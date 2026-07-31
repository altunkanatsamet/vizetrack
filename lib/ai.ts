import { fetch as expoFetch } from "expo/fetch";

import { findCountry } from "@/lib/countries";
import { CATEGORY_LABELS, EMPLOYMENT_LABELS, PURPOSE_LABELS } from "@/lib/visa-rules";
import type {
  AiServiceError,
  ApplicationProfile,
  ChatMessage,
  CoverLetterDraft,
  DocumentAiAnalysis,
  DocumentItem,
  RejectionRiskAssessment,
} from "@/types";

const GROQ_API_KEY = process.env.EXPO_PUBLIC_GROQ_API_KEY;
const GROQ_BASE_URL = "https://api.groq.com/openai/v1/chat/completions";
const TEXT_MODEL = process.env.EXPO_PUBLIC_GROQ_TEXT_MODEL || "llama-3.3-70b-versatile";
const VISION_MODEL =
  process.env.EXPO_PUBLIC_GROQ_VISION_MODEL || "meta-llama/llama-4-scout-17b-16e-instruct";

export function isAiConfigured(): boolean {
  return Boolean(GROQ_API_KEY);
}

export class AiError extends Error {
  kind: AiServiceError["kind"];
  constructor(kind: AiServiceError["kind"], message: string) {
    super(message);
    this.kind = kind;
  }
}

function missingKeyError(): AiError {
  return new AiError(
    "missing_key",
    "AI özellikleri için Groq API anahtarı yapılandırılmamış. Lütfen .env dosyasında EXPO_PUBLIC_GROQ_API_KEY değerini ayarlayın."
  );
}

async function classifyResponseError(response: {
  status: number;
  text: () => Promise<string>;
}): Promise<AiError> {
  if (response.status === 401 || response.status === 403) {
    return new AiError("missing_key", "Groq API anahtarı geçersiz veya yetkisiz.");
  }
  if (response.status === 429) {
    return new AiError("rate_limit", "İstek limiti aşıldı. Lütfen biraz sonra tekrar deneyin.");
  }
  let detail = "";
  try {
    const body = await response.text();
    detail = body.slice(0, 200);
  } catch {
    // ignore
  }
  return new AiError("unknown", `AI servisi bir hata döndürdü (${response.status}). ${detail}`);
}

function classifyNetworkError(err: unknown): AiError {
  if (err instanceof AiError) return err;
  const message = err instanceof Error ? err.message : String(err);
  if (/network|fetch failed|timed out|abort/i.test(message)) {
    return new AiError("network", "İnternet bağlantınızı kontrol edip tekrar deneyin.");
  }
  return new AiError("unknown", "Beklenmeyen bir hata oluştu. Lütfen tekrar deneyin.");
}

interface GroqMessageContentPart {
  type: "text" | "image_url";
  text?: string;
  image_url?: { url: string };
}

interface GroqMessage {
  role: "system" | "user" | "assistant";
  content: string | GroqMessageContentPart[];
}

async function streamChatCompletion(
  messages: GroqMessage[],
  options: { model?: string; onDelta?: (chunk: string) => void; signal?: AbortSignal; jsonMode?: boolean } = {}
): Promise<string> {
  if (!GROQ_API_KEY) throw missingKeyError();

  let response: Response;
  try {
    response = await expoFetch(GROQ_BASE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: options.model ?? TEXT_MODEL,
        messages,
        stream: true,
        temperature: 0.4,
        ...(options.jsonMode ? { response_format: { type: "json_object" } } : {}),
      }),
      signal: options.signal,
    });
  } catch (err) {
    throw classifyNetworkError(err);
  }

  if (!response.ok || !response.body) {
    throw await classifyResponseError(response);
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let fullText = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });

    const lines = buffer.split("\n");
    buffer = lines.pop() ?? "";

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed.startsWith("data:")) continue;
      const payload = trimmed.slice(5).trim();
      if (payload === "[DONE]") continue;
      try {
        const json = JSON.parse(payload);
        const delta: string | undefined = json.choices?.[0]?.delta?.content;
        if (delta) {
          fullText += delta;
          options.onDelta?.(delta);
        }
      } catch {
        // ignore malformed keep-alive lines
      }
    }
  }

  return fullText;
}

function documentSummary(documents: DocumentItem[]): string {
  if (documents.length === 0) return "Henüz belge listesi oluşturulmadı.";
  const missing = documents.filter((d) => d.status === "missing").map((d) => d.title);
  const expiring = documents.filter((d) => d.status === "expiring").map((d) => d.title);
  const complete = documents.filter((d) => d.status === "complete").length;

  const parts = [`Tamamlanan: ${complete}/${documents.length}`];
  if (missing.length) parts.push(`Eksik belgeler: ${missing.join(", ")}`);
  if (expiring.length) parts.push(`Süresi geçen belgeler: ${expiring.join(", ")}`);
  return parts.join(". ");
}

function profileSummary(profile: ApplicationProfile | null): string {
  if (!profile) return "Kullanıcı henüz onboarding sürecini tamamlamadı.";
  const passport = findCountry(profile.passportCountryCode)?.name ?? profile.passportCountryCode;
  const destination = findCountry(profile.destinationCountryCode)?.name ?? profile.destinationCountryCode;
  return [
    `Pasaport ülkesi: ${passport}`,
    `Hedef ülke: ${destination}`,
    `Seyahat amacı: ${PURPOSE_LABELS[profile.purpose]}`,
    `İstihdam durumu: ${EMPLOYMENT_LABELS[profile.employmentStatus]}`,
  ].join(". ");
}

const ASSISTANT_SYSTEM_PROMPT = `Sen VisaTrack uygulamasının vize danışmanı yapay zeka asistanısın. Kullanıcılara vize başvuru süreçleri, gerekli belgeler, randevu süreçleri ve genel prosedürler hakkında net, doğru ve güven veren bilgi ver. Kurumsal ama sıcak bir üslup kullan. Kesin hukuki garanti verme; resmi kaynakları teyit etmelerini öner. Yanıtlarını Türkçe ver, kısa paragraflar ve gerektiğinde madde işaretleri kullan.`;

export async function sendAssistantMessage(params: {
  profile: ApplicationProfile | null;
  documents: DocumentItem[];
  history: ChatMessage[];
  userMessage: string;
  onDelta?: (chunk: string) => void;
  signal?: AbortSignal;
}): Promise<string> {
  const contextMessage = `Kullanıcı bağlamı:\n${profileSummary(params.profile)}\nBelge durumu: ${documentSummary(
    params.documents
  )}`;

  const messages: GroqMessage[] = [
    { role: "system", content: ASSISTANT_SYSTEM_PROMPT },
    { role: "system", content: contextMessage },
    ...params.history.slice(-10).map((m) => ({ role: m.role, content: m.content }) as GroqMessage),
    { role: "user", content: params.userMessage },
  ];

  try {
    return await streamChatCompletion(messages, { onDelta: params.onDelta, signal: params.signal });
  } catch (err) {
    throw classifyNetworkError(err);
  }
}

export async function generateCoverLetter(params: {
  profile: ApplicationProfile;
  fullName: string;
  extraDetails: string;
  onDelta?: (chunk: string) => void;
  signal?: AbortSignal;
}): Promise<CoverLetterDraft> {
  const passport = findCountry(params.profile.passportCountryCode)?.nameEn ?? params.profile.passportCountryCode;
  const destination = findCountry(params.profile.destinationCountryCode)?.nameEn ?? params.profile.destinationCountryCode;

  const prompt = `Write a formal, professional visa cover letter in English for a visa application with the following details:
- Applicant full name: ${params.fullName || "The Applicant"}
- Passport country: ${passport}
- Destination country: ${destination}
- Purpose of travel: ${PURPOSE_LABELS[params.profile.purpose]}
- Employment status: ${EMPLOYMENT_LABELS[params.profile.employmentStatus]}
- Additional details from the applicant: ${params.extraDetails || "None provided."}

The letter should be addressed to the consular officer, be concise (250-350 words), follow standard business letter formatting, and clearly state the purpose, duration, funding, and intent to return. Do not include placeholder brackets except for [Date] and [Signature] at the very end.`;

  try {
    const content = await streamChatCompletion(
      [
        {
          role: "system",
          content:
            "You are an expert visa consultant who writes formal, well-structured cover letters for visa applications.",
        },
        { role: "user", content: prompt },
      ],
      { onDelta: params.onDelta, signal: params.signal }
    );
    return { content, generatedAt: new Date().toISOString() };
  } catch (err) {
    throw classifyNetworkError(err);
  }
}

function extractJson<T>(raw: string): T {
  const trimmed = raw.trim();
  const start = trimmed.indexOf("{");
  const end = trimmed.lastIndexOf("}");
  if (start === -1 || end === -1) throw new AiError("unknown", "AI yanıtı işlenemedi.");
  return JSON.parse(trimmed.slice(start, end + 1)) as T;
}

export async function analyzeDocumentImage(params: {
  base64Image: string;
  mimeType: string;
  documentTitle: string;
  signal?: AbortSignal;
}): Promise<DocumentAiAnalysis> {
  if (!GROQ_API_KEY) throw missingKeyError();

  const prompt = `Bu görsel bir "${params.documentTitle}" belgesi olarak yüklendi. Görseli incele ve şu formatta SADECE JSON döndür:
{"summary": "belgenin ne olduğuna ve genel durumuna dair 1-2 cümlelik Türkçe özet", "looksValid": true veya false, "concerns": ["varsa endişe/eksiklikleri listeleyen kısa Türkçe maddeler"]}
Belgenin okunaklı, güncel ve istenen belge türüyle uyumlu görünüp görünmediğini değerlendir.`;

  const messages: GroqMessage[] = [
    {
      role: "user",
      content: [
        { type: "text", text: prompt },
        { type: "image_url", image_url: { url: `data:${params.mimeType};base64,${params.base64Image}` } },
      ],
    },
  ];

  try {
    const raw = await streamChatCompletion(messages, { model: VISION_MODEL, signal: params.signal });
    const parsed = extractJson<{ summary: string; looksValid: boolean; concerns: string[] }>(raw);
    return { ...parsed, analyzedAt: new Date().toISOString() };
  } catch (err) {
    throw classifyNetworkError(err);
  }
}

export async function assessRejectionRisk(params: {
  profile: ApplicationProfile;
  documents: DocumentItem[];
  signal?: AbortSignal;
}): Promise<RejectionRiskAssessment> {
  const missing = params.documents.filter((d) => d.status === "missing");
  const expiring = params.documents.filter((d) => d.status === "expiring");
  const categoryBreakdown = params.documents.reduce<Record<string, { total: number; missing: number }>>(
    (acc, d) => {
      acc[d.category] = acc[d.category] ?? { total: 0, missing: 0 };
      acc[d.category].total += 1;
      if (d.status !== "complete") acc[d.category].missing += 1;
      return acc;
    },
    {}
  );

  const prompt = `Aşağıdaki vize başvurusu profilini ve belge durumunu değerlendirerek ret riskini analiz et.

${profileSummary(params.profile)}
Toplam belge: ${params.documents.length}, Eksik: ${missing.length}, Süresi geçen: ${expiring.length}
Kategori bazlı eksikler: ${Object.entries(categoryBreakdown)
    .map(([cat, v]) => `${CATEGORY_LABELS[cat as keyof typeof CATEGORY_LABELS] ?? cat}: ${v.missing}/${v.total} eksik`)
    .join(", ")}

SADECE şu JSON formatında yanıt ver:
{"riskLevel": "low" | "medium" | "high", "summary": "genel değerlendirme, 1-2 cümle Türkçe", "weakPoints": ["zayıf noktalar, Türkçe maddeler"], "improvements": ["somut iyileştirme önerileri, Türkçe maddeler"]}`;

  try {
    const raw = await streamChatCompletion(
      [
        {
          role: "system",
          content:
            "Sen deneyimli bir vize danışmanısın. Başvuru profillerini objektif biçimde değerlendirip ret riskini tahmin ediyorsun.",
        },
        { role: "user", content: prompt },
      ],
      { jsonMode: true, signal: params.signal }
    );
    const parsed = extractJson<{
      riskLevel: RejectionRiskAssessment["riskLevel"];
      summary: string;
      weakPoints: string[];
      improvements: string[];
    }>(raw);
    return { ...parsed, assessedAt: new Date().toISOString() };
  } catch (err) {
    throw classifyNetworkError(err);
  }
}

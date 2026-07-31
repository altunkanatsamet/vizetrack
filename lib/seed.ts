import { generateDocumentChecklist } from "@/lib/visa-rules";
import type {
  Appointment,
  ApplicationProfile,
  CommunityEntry,
  DocumentItem,
} from "@/types";

export const DEMO_PROFILE: ApplicationProfile = {
  passportCountryCode: "TR",
  destinationCountryCode: "DE",
  purpose: "tourist",
  employmentStatus: "employed",
};

function daysFromNow(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString();
}

export function buildDemoStartedAt(): string {
  return daysFromNow(-14);
}

export function buildDemoDocuments(): DocumentItem[] {
  const base = generateDocumentChecklist(DEMO_PROFILE);
  const patch: Record<string, Partial<DocumentItem>> = {
    passport_copy: {
      status: "complete",
      documentDate: daysFromNow(-60),
      file: {
        uri: "",
        name: "pasaport_fotokopisi.jpg",
        mimeType: "image/jpeg",
        size: 482_000,
        uploadedAt: daysFromNow(-13),
      },
    },
    application_form: {
      status: "complete",
      documentDate: daysFromNow(-12),
      file: {
        uri: "",
        name: "basvuru_formu.pdf",
        mimeType: "application/pdf",
        size: 210_000,
        uploadedAt: daysFromNow(-12),
      },
    },
    bank_statement: {
      status: "expiring",
      documentDate: daysFromNow(-100),
      file: {
        uri: "",
        name: "banka_dokumu.pdf",
        mimeType: "application/pdf",
        size: 340_000,
        uploadedAt: daysFromNow(-100),
      },
      note: "Güncel dönem hesap özeti bankadan tekrar istenecek.",
    },
    flight_reservation: {
      status: "complete",
      documentDate: daysFromNow(-5),
      file: {
        uri: "",
        name: "ucak_rezervasyonu.pdf",
        mimeType: "application/pdf",
        size: 128_000,
        uploadedAt: daysFromNow(-5),
      },
    },
    accommodation: {
      status: "complete",
      documentDate: daysFromNow(-5),
      file: {
        uri: "",
        name: "otel_rezervasyonu.pdf",
        mimeType: "application/pdf",
        size: 96_000,
        uploadedAt: daysFromNow(-5),
      },
    },
  };

  return base.map((doc) => (patch[doc.id] ? { ...doc, ...patch[doc.id] } : doc));
}

export function buildDemoAppointment(): Appointment {
  return {
    id: "demo-appointment",
    date: daysFromNow(18),
    time: "10:00",
    location: "VFS Global İstanbul Merkezi",
    consulate: "Almanya Konsolosluğu",
    notifyNewSlots: true,
    reminderNotificationId: null,
  };
}

const COMMUNITY_COUNTRIES = ["DE", "FR", "IT", "ES", "NL", "GB", "US", "GR", "AT", "SE"];
const CONSULATES: Record<string, string[]> = {
  DE: ["İstanbul Konsolosluğu", "Ankara Büyükelçiliği", "İzmir Konsolosluğu"],
  FR: ["İstanbul Konsolosluğu", "Ankara Büyükelçiliği"],
  IT: ["İstanbul Konsolosluğu", "Ankara Büyükelçiliği"],
  ES: ["İstanbul Konsolosluğu"],
  NL: ["İstanbul Konsolosluğu", "Ankara Büyükelçiliği"],
  GB: ["İstanbul VAC", "Ankara VAC"],
  US: ["İstanbul Konsolosluğu", "Ankara Büyükelçiliği"],
  GR: ["İstanbul Konsolosluğu", "Bursa Konsolosluğu"],
  AT: ["İstanbul Konsolosluğu"],
  SE: ["İstanbul Konsolosluğu"],
};
const PURPOSES: CommunityEntry["purpose"][] = ["tourist", "business", "student", "family"];

function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

export function buildDemoCommunityEntries(count = 38): CommunityEntry[] {
  const rand = seededRandom(42);
  const entries: CommunityEntry[] = [];
  for (let i = 0; i < count; i++) {
    const countryCode = COMMUNITY_COUNTRIES[Math.floor(rand() * COMMUNITY_COUNTRIES.length)];
    const consulateOptions = CONSULATES[countryCode];
    const consulate = consulateOptions[Math.floor(rand() * consulateOptions.length)];
    const purpose = PURPOSES[Math.floor(rand() * PURPOSES.length)];
    const processingDays = 5 + Math.floor(rand() * 25);
    const approved = rand() > 0.14;
    const submittedDate = daysFromNow(-Math.floor(rand() * 200) - 5);
    entries.push({
      id: `community-${i}`,
      countryCode,
      consulate,
      purpose,
      processingDays,
      result: approved ? "approved" : "rejected",
      submittedDate,
      isUserSubmitted: false,
    });
  }
  return entries.sort((a, b) => (a.submittedDate < b.submittedDate ? 1 : -1));
}

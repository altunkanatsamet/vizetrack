import { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { Badge, type BadgeTone } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Screen } from "@/components/ui/Screen";
import { Skeleton } from "@/components/ui/Skeleton";
import { TopBar } from "@/components/ui/TopBar";
import { AiErrorBanner } from "@/components/feature/AiErrorBanner";
import { useTheme } from "@/hooks/useTheme";
import { AiError, assessRejectionRisk, isAiConfigured } from "@/lib/ai";
import { spacing } from "@/lib/theme";
import { useDocumentStore } from "@/store/documentStore";
import { useOnboardingStore } from "@/store/onboardingStore";
import type { AiErrorKind, RejectionRiskAssessment } from "@/types";

const RISK_LABEL: Record<RejectionRiskAssessment["riskLevel"], string> = {
  low: "Düşük Risk",
  medium: "Orta Risk",
  high: "Yüksek Risk",
};
const RISK_TONE: Record<RejectionRiskAssessment["riskLevel"], BadgeTone> = {
  low: "success",
  medium: "warning",
  high: "error",
};

export default function RiskAssessmentScreen() {
  const theme = useTheme();
  const profile = useOnboardingStore((s) => s.profile);
  const documents = useDocumentStore((s) => s.documents);

  const [result, setResult] = useState<RejectionRiskAssessment | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<{ kind: AiErrorKind; message: string } | null>(null);

  const run = async () => {
    if (!profile) return;
    if (!isAiConfigured()) {
      setError({ kind: "missing_key", message: "Groq API anahtarı yapılandırılmamış." });
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const assessment = await assessRejectionRisk({ profile, documents });
      setResult(assessment);
    } catch (err) {
      const aiErr = err instanceof AiError ? err : new AiError("unknown", "Beklenmeyen bir hata oluştu.");
      setError({ kind: aiErr.kind, message: aiErr.message });
    } finally {
      setLoading(false);
    }
  };

  if (!profile) {
    return (
      <Screen>
        <TopBar variant="detail" title="Ret Riski Değerlendirmesi" />
        <View style={{ padding: spacing.lg }}>
          <Text style={[theme.typography.bodyLg, { color: theme.colors.onSurfaceVariant }]}>
            Değerlendirme için önce onboarding sürecini tamamlayın.
          </Text>
        </View>
      </Screen>
    );
  }

  return (
    <Screen>
      <TopBar variant="detail" title="Ret Riski Değerlendirmesi" />
      <ScrollView contentContainerStyle={{ padding: spacing.lg, gap: spacing.md, paddingBottom: spacing.xxxl }}>
        <Text style={[theme.typography.bodyMd, { color: theme.colors.onSurfaceVariant }]}>
          Profiliniz ve belge durumunuza göre yapay zeka destekli bir değerlendirme oluşturur; zayıf
          noktaları ve iyileştirme önerilerini listeler.
        </Text>

        {!result && !loading ? (
          <Button label="Değerlendirmeyi Başlat" onPress={run} />
        ) : null}

        {loading ? (
          <View style={{ gap: spacing.sm }}>
            <Skeleton height={28} width="50%" />
            <Skeleton height={80} borderRadius={16} />
            <Skeleton height={120} borderRadius={16} />
          </View>
        ) : null}

        {error ? <AiErrorBanner kind={error.kind} message={error.message} onRetry={run} /> : null}

        {result ? (
          <View style={{ gap: spacing.md }}>
            <Card>
              <Badge label={RISK_LABEL[result.riskLevel]} tone={RISK_TONE[result.riskLevel]} />
              <Text style={[theme.typography.bodyLg, { color: theme.colors.onSurface, marginTop: spacing.sm }]}>
                {result.summary}
              </Text>
            </Card>

            {result.weakPoints.length > 0 ? (
              <View>
                <Text style={[theme.typography.titleMd, { color: theme.colors.onSurface, marginBottom: spacing.xs }]}>
                  Zayıf Noktalar
                </Text>
                <Card>
                  <View style={{ gap: spacing.xs }}>
                    {result.weakPoints.map((point, i) => (
                      <View key={i} style={{ flexDirection: "row", gap: spacing.xs }}>
                        <Ionicons name="alert-circle-outline" size={18} color={theme.colors.error} />
                        <Text style={[theme.typography.bodyMd, { color: theme.colors.onSurface, flex: 1 }]}>
                          {point}
                        </Text>
                      </View>
                    ))}
                  </View>
                </Card>
              </View>
            ) : null}

            {result.improvements.length > 0 ? (
              <View>
                <Text style={[theme.typography.titleMd, { color: theme.colors.onSurface, marginBottom: spacing.xs }]}>
                  İyileştirme Önerileri
                </Text>
                <Card>
                  <View style={{ gap: spacing.xs }}>
                    {result.improvements.map((point, i) => (
                      <View key={i} style={{ flexDirection: "row", gap: spacing.xs }}>
                        <Ionicons name="bulb-outline" size={18} color={theme.colors.primaryContainer} />
                        <Text style={[theme.typography.bodyMd, { color: theme.colors.onSurface, flex: 1 }]}>
                          {point}
                        </Text>
                      </View>
                    ))}
                  </View>
                </Card>
              </View>
            ) : null}

            <Button label="Yeniden Değerlendir" variant="secondary" onPress={run} />
          </View>
        ) : null}
      </ScrollView>
    </Screen>
  );
}

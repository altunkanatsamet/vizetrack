import { useState } from "react";
import { ScrollView, Share, Text, TextInput, View } from "react-native";
import * as Clipboard from "expo-clipboard";

import { Button } from "@/components/ui/Button";
import { Screen } from "@/components/ui/Screen";
import { TopBar } from "@/components/ui/TopBar";
import { AiErrorBanner } from "@/components/feature/AiErrorBanner";
import { useTheme } from "@/hooks/useTheme";
import { AiError, generateCoverLetter, isAiConfigured } from "@/lib/ai";
import { radius, spacing } from "@/lib/theme";
import { useAuthStore } from "@/store/authStore";
import { useOnboardingStore } from "@/store/onboardingStore";
import { useToastStore } from "@/store/toastStore";
import type { AiErrorKind } from "@/types";

export default function CoverLetterScreen() {
  const theme = useTheme();
  const profile = useOnboardingStore((s) => s.profile);
  const user = useAuthStore((s) => s.currentUser);
  const showToast = useToastStore((s) => s.show);

  const [extraDetails, setExtraDetails] = useState("");
  const [letter, setLetter] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<{ kind: AiErrorKind; message: string } | null>(null);

  const generate = async () => {
    if (!profile) return;

    if (!isAiConfigured()) {
      setError({ kind: "missing_key", message: "Groq API anahtarı yapılandırılmamış." });
      return;
    }

    setLoading(true);
    setError(null);
    setLetter("");
    let accumulated = "";

    try {
      const draft = await generateCoverLetter({
        profile,
        fullName: user?.name ?? "",
        extraDetails,
        onDelta: (chunk) => {
          accumulated += chunk;
          setLetter(accumulated);
        },
      });
      setLetter(draft.content);
    } catch (err) {
      const aiErr = err instanceof AiError ? err : new AiError("unknown", "Beklenmeyen bir hata oluştu.");
      setError({ kind: aiErr.kind, message: aiErr.message });
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    await Clipboard.setStringAsync(letter);
    showToast("Metin panoya kopyalandı.", "success");
  };

  const handleShare = async () => {
    try {
      await Share.share({ message: letter });
    } catch {
      // user cancelled — no-op
    }
  };

  if (!profile) {
    return (
      <Screen>
        <TopBar variant="detail" title="Niyet Mektubu" />
        <View style={{ padding: spacing.lg }}>
          <Text style={[theme.typography.bodyLg, { color: theme.colors.onSurfaceVariant }]}>
            Niyet mektubu oluşturmak için önce onboarding sürecini tamamlayın.
          </Text>
        </View>
      </Screen>
    );
  }

  return (
    <Screen>
      <TopBar variant="detail" title="Niyet Mektubu" />
      <ScrollView contentContainerStyle={{ padding: spacing.lg, gap: spacing.md, paddingBottom: spacing.xxxl }}>
        <Text style={[theme.typography.bodyMd, { color: theme.colors.onSurfaceVariant }]}>
          Seyahat bilgilerinizden yola çıkarak konsolosluğa sunulacak resmi bir İngilizce niyet mektubu
          oluşturur. İsterseniz eklemek istediğiniz detayları aşağıya yazabilirsiniz.
        </Text>

        <TextInput
          multiline
          placeholder="Eklemek istediğiniz ek detaylar (opsiyonel)…"
          placeholderTextColor={theme.colors.onSurfaceVariant}
          value={extraDetails}
          onChangeText={setExtraDetails}
          style={[
            theme.typography.bodyMd,
            {
              minHeight: 80,
              textAlignVertical: "top",
              color: theme.colors.onSurface,
              backgroundColor: theme.colors.surfaceContainerLow,
              borderRadius: radius.md,
              borderWidth: 1,
              borderColor: theme.colors.cardBorder,
              padding: spacing.sm,
            },
          ]}
        />

        <Button label={letter ? "Yeniden Oluştur" : "Niyet Mektubu Oluştur"} onPress={generate} loading={loading} />

        {error ? <AiErrorBanner kind={error.kind} message={error.message} onRetry={generate} /> : null}

        {letter ? (
          <View style={{ gap: spacing.sm }}>
            <TextInput
              multiline
              value={letter}
              onChangeText={setLetter}
              style={[
                theme.typography.bodyMd,
                {
                  minHeight: 320,
                  textAlignVertical: "top",
                  color: theme.colors.onSurface,
                  backgroundColor: theme.colors.surfaceContainerLow,
                  borderRadius: radius.md,
                  borderWidth: 1,
                  borderColor: theme.colors.cardBorder,
                  padding: spacing.sm,
                },
              ]}
            />
            <View style={{ flexDirection: "row", gap: spacing.xs }}>
              <View style={{ flex: 1 }}>
                <Button label="Kopyala" variant="secondary" onPress={handleCopy} />
              </View>
              <View style={{ flex: 1 }}>
                <Button label="Paylaş" variant="secondary" onPress={handleShare} />
              </View>
            </View>
          </View>
        ) : null}
      </ScrollView>
    </Screen>
  );
}

import { useState } from "react";
import { router } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Screen } from "@/components/ui/Screen";
import { useTheme } from "@/hooks/useTheme";
import { spacing, radius } from "@/lib/theme";
import { emailError } from "@/lib/validation";
import { useAuthStore } from "@/store/authStore";
import { useToastStore } from "@/store/toastStore";

export default function ForgotPasswordScreen() {
  const theme = useTheme();
  const requestPasswordReset = useAuthStore((s) => s.requestPasswordReset);
  const showToast = useToastStore((s) => s.show);

  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | undefined>();
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async () => {
    const err = emailError(email);
    setError(err);
    if (err) return;

    setLoading(true);
    const result = await requestPasswordReset(email);
    setLoading(false);

    if (!result.success) {
      setError(result.error);
      return;
    }
    setSent(true);
    showToast("Şifre sıfırlama bağlantısı e-postanıza gönderildi.", "success");
  };

  return (
    <Screen>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          paddingHorizontal: spacing.lg,
          paddingTop: spacing.xl,
        }}
      >
        <Pressable onPress={() => router.back()} hitSlop={10}>
          <Ionicons name="arrow-back" size={22} color={theme.colors.onSurface} />
        </Pressable>
      </View>
      <ScrollView
        contentContainerStyle={{ paddingHorizontal: spacing.lg, paddingVertical: spacing.lg }}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={[theme.typography.headlineMd, { color: theme.colors.onSurface }]}>
          Şifremi Unuttum
        </Text>
        <Text
          style={[
            theme.typography.bodyLg,
            { color: theme.colors.onSurfaceVariant, marginTop: spacing.xxs, marginBottom: spacing.lg },
          ]}
        >
          Hesabınıza kayıtlı e-posta adresini girin, size sıfırlama bağlantısı gönderelim.
        </Text>

        {sent ? (
          <View
            style={{
              backgroundColor: theme.colors.successContainer,
              borderRadius: radius.lg,
              padding: spacing.md,
              flexDirection: "row",
              gap: spacing.xs,
              alignItems: "flex-start",
            }}
          >
            <Ionicons name="checkmark-circle" size={20} color={theme.colors.onSuccessContainer} />
            <Text
              style={[theme.typography.bodyMd, { color: theme.colors.onSuccessContainer, flex: 1 }]}
            >
              {email} adresine bir sıfırlama bağlantısı gönderdik. Gelen kutunuzu kontrol edin.
            </Text>
          </View>
        ) : (
          <View style={{ gap: spacing.sm }}>
            <Input
              label="E-posta"
              placeholder="ornek@email.com"
              autoCapitalize="none"
              keyboardType="email-address"
              leftIcon="mail-outline"
              value={email}
              onChangeText={(v) => {
                setEmail(v);
                if (error) setError(undefined);
              }}
              error={error}
            />
            <Button label="Sıfırlama Bağlantısı Gönder" onPress={handleSubmit} loading={loading} />
          </View>
        )}
      </ScrollView>
    </Screen>
  );
}

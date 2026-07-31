import { useState } from "react";
import { Link } from "expo-router";
import {
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { LogoMark } from "@/components/ui/LogoMark";
import { Screen } from "@/components/ui/Screen";
import { useTheme } from "@/hooks/useTheme";
import { spacing } from "@/lib/theme";
import { emailError, passwordError } from "@/lib/validation";
import { useAuthStore, DEMO_EMAIL, DEMO_PASSWORD } from "@/store/authStore";
import { useToastStore } from "@/store/toastStore";

export default function LoginScreen() {
  const theme = useTheme();
  const login = useAuthStore((s) => s.login);
  const showToast = useToastStore((s) => s.show);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [formError, setFormError] = useState<string | undefined>();
  const [loading, setLoading] = useState(false);

  const fillDemo = () => {
    setEmail(DEMO_EMAIL);
    setPassword(DEMO_PASSWORD);
    setErrors({});
    setFormError(undefined);
  };

  const handleSubmit = async () => {
    const nextErrors = { email: emailError(email), password: passwordError(password) };
    setErrors(nextErrors);
    setFormError(undefined);
    if (nextErrors.email || nextErrors.password) return;

    setLoading(true);
    const result = await login(email, password);
    setLoading(false);

    if (!result.success) {
      setFormError(result.error);
      return;
    }
    showToast("Giriş başarılı, hoş geldiniz!", "success");
  };

  return (
    <Screen>
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: "center",
          paddingHorizontal: spacing.lg,
          paddingVertical: spacing.xxl,
        }}
        keyboardShouldPersistTaps="handled"
      >
        <View style={{ alignItems: "center", marginBottom: spacing.lg }}>
          <LogoMark />
          <Text
            style={[
              theme.typography.displayLg,
              { color: theme.colors.primaryContainer, marginTop: spacing.sm },
            ]}
          >
            VisaTrack
          </Text>
          <Text
            style={[
              theme.typography.bodyLg,
              { color: theme.colors.onSurfaceVariant, marginTop: spacing.xxs },
            ]}
          >
            Hesabınıza giriş yapın
          </Text>
        </View>

        <View style={{ gap: spacing.sm }}>
          <Input
            label="E-posta"
            placeholder="ornek@email.com"
            autoCapitalize="none"
            keyboardType="email-address"
            autoComplete="email"
            leftIcon="mail-outline"
            value={email}
            onChangeText={(v) => {
              setEmail(v);
              if (errors.email) setErrors((e) => ({ ...e, email: undefined }));
            }}
            error={errors.email}
          />

          <View>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: spacing.xxs,
              }}
            >
              <Text style={[theme.typography.bodyMd, { color: theme.colors.onSurface, fontWeight: "600" }]}>
                Şifre
              </Text>
              <Link href="/(auth)/forgot-password" asChild>
                <Pressable hitSlop={8}>
                  <Text style={[theme.typography.bodySm, { color: theme.colors.primaryContainer }]}>
                    Şifremi Unuttum
                  </Text>
                </Pressable>
              </Link>
            </View>
            <Input
              placeholder="••••••••"
              isPassword
              autoCapitalize="none"
              autoComplete="password"
              leftIcon="lock-closed-outline"
              value={password}
              onChangeText={(v) => {
                setPassword(v);
                if (errors.password) setErrors((e) => ({ ...e, password: undefined }));
              }}
              error={errors.password}
            />
          </View>

          {formError ? (
            <Text style={[theme.typography.bodySm, { color: theme.colors.error }]}>{formError}</Text>
          ) : null}

          <Button label="Giriş Yap" onPress={handleSubmit} loading={loading} />

          <Pressable onPress={fillDemo} hitSlop={8} style={{ alignSelf: "center", marginTop: spacing.xxs }}>
            <Text style={[theme.typography.bodySm, { color: theme.colors.onSurfaceVariant }]}>
              Demo hesapla doldur
            </Text>
          </Pressable>
        </View>

        <View
          style={{
            flexDirection: "row",
            justifyContent: "center",
            marginTop: spacing.xl,
            gap: spacing.xxs,
          }}
        >
          <Text style={[theme.typography.bodyMd, { color: theme.colors.onSurfaceVariant }]}>
            Hesabınız yok mu?
          </Text>
          <Link href="/(auth)/register" asChild>
            <Pressable hitSlop={8}>
              <Text style={[theme.typography.bodyMd, { color: theme.colors.primaryContainer, fontWeight: "700" }]}>
                Hesap Oluştur
              </Text>
            </Pressable>
          </Link>
        </View>
      </ScrollView>
    </Screen>
  );
}

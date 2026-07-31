import { useState } from "react";
import { Link, router } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Screen } from "@/components/ui/Screen";
import { useTheme } from "@/hooks/useTheme";
import { spacing } from "@/lib/theme";
import { emailError, nameError, passwordError } from "@/lib/validation";
import { resetApplicationData } from "@/lib/appInit";
import { useAuthStore } from "@/store/authStore";
import { useToastStore } from "@/store/toastStore";

interface FormErrors {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

export default function RegisterScreen() {
  const theme = useTheme();
  const register = useAuthStore((s) => s.register);
  const showToast = useToastStore((s) => s.show);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [formError, setFormError] = useState<string | undefined>();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    const nextErrors: FormErrors = {
      name: nameError(name),
      email: emailError(email),
      password: passwordError(password),
      confirmPassword:
        confirmPassword !== password ? "Şifreler eşleşmiyor." : undefined,
    };
    setErrors(nextErrors);
    setFormError(undefined);
    if (Object.values(nextErrors).some(Boolean)) return;

    setLoading(true);
    const result = await register(name, email, password);
    setLoading(false);

    if (!result.success) {
      setFormError(result.error);
      return;
    }
    resetApplicationData();
    showToast("Hesabınız oluşturuldu!", "success");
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
          Hesap Oluştur
        </Text>
        <Text
          style={[
            theme.typography.bodyLg,
            { color: theme.colors.onSurfaceVariant, marginTop: spacing.xxs, marginBottom: spacing.lg },
          ]}
        >
          Vize başvuru sürecinizi takip etmeye başlayın.
        </Text>

        <View style={{ gap: spacing.sm }}>
          <Input
            label="Ad Soyad"
            placeholder="Adınız Soyadınız"
            leftIcon="person-outline"
            autoComplete="name"
            value={name}
            onChangeText={(v) => {
              setName(v);
              if (errors.name) setErrors((e) => ({ ...e, name: undefined }));
            }}
            error={errors.name}
          />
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
          <Input
            label="Şifre"
            placeholder="En az 8 karakter"
            isPassword
            autoCapitalize="none"
            leftIcon="lock-closed-outline"
            value={password}
            onChangeText={(v) => {
              setPassword(v);
              if (errors.password) setErrors((e) => ({ ...e, password: undefined }));
            }}
            error={errors.password}
          />
          <Input
            label="Şifre Tekrar"
            placeholder="Şifrenizi tekrar girin"
            isPassword
            autoCapitalize="none"
            leftIcon="lock-closed-outline"
            value={confirmPassword}
            onChangeText={(v) => {
              setConfirmPassword(v);
              if (errors.confirmPassword) setErrors((e) => ({ ...e, confirmPassword: undefined }));
            }}
            error={errors.confirmPassword}
          />

          {formError ? (
            <Text style={[theme.typography.bodySm, { color: theme.colors.error }]}>{formError}</Text>
          ) : null}

          <Button label="Hesap Oluştur" onPress={handleSubmit} loading={loading} />
        </View>

        <View
          style={{ flexDirection: "row", justifyContent: "center", marginTop: spacing.lg, gap: spacing.xxs }}
        >
          <Text style={[theme.typography.bodyMd, { color: theme.colors.onSurfaceVariant }]}>
            Zaten bir hesabınız var mı?
          </Text>
          <Link href="/(auth)/login" asChild>
            <Pressable hitSlop={8}>
              <Text style={[theme.typography.bodyMd, { color: theme.colors.primaryContainer, fontWeight: "700" }]}>
                Giriş Yap
              </Text>
            </Pressable>
          </Link>
        </View>
      </ScrollView>
    </Screen>
  );
}

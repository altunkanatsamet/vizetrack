import { useEffect, useState } from "react";
import { Modal, Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useTheme } from "@/hooks/useTheme";
import { spacing } from "@/lib/theme";
import { emailError, nameError } from "@/lib/validation";

interface EditAccountModalProps {
  visible: boolean;
  initialName: string;
  initialEmail: string;
  onClose: () => void;
  onSave: (name: string, email: string) => void;
}

export function EditAccountModal({ visible, initialName, initialEmail, onClose, onSave }: EditAccountModalProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  const [name, setName] = useState(initialName);
  const [email, setEmail] = useState(initialEmail);
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});

  useEffect(() => {
    if (visible) {
      setName(initialName);
      setEmail(initialEmail);
      setErrors({});
    }
  }, [visible, initialName, initialEmail]);

  const handleSave = () => {
    const nextErrors = { name: nameError(name), email: emailError(email) };
    setErrors(nextErrors);
    if (nextErrors.name || nextErrors.email) return;
    onSave(name.trim(), email.trim());
  };

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <View style={{ flex: 1, backgroundColor: theme.colors.background, paddingTop: insets.top }}>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingHorizontal: spacing.lg,
            paddingBottom: spacing.sm,
          }}
        >
          <Pressable onPress={onClose} hitSlop={10}>
            <Ionicons name="close" size={24} color={theme.colors.onSurface} />
          </Pressable>
          <Text style={[theme.typography.titleMd, { color: theme.colors.onSurface }]}>Hesap Bilgileri</Text>
          <View style={{ width: 24 }} />
        </View>
        <View style={{ padding: spacing.lg, gap: spacing.md }}>
          <Input label="Ad Soyad" value={name} onChangeText={setName} error={errors.name} />
          <Input
            label="E-posta"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
            error={errors.email}
          />
          <Button label="Kaydet" onPress={handleSave} />
        </View>
      </View>
    </Modal>
  );
}

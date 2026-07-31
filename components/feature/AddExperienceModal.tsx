import { useState } from "react";
import { Modal, Pressable, ScrollView, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Input } from "@/components/ui/Input";
import { CountrySelectField } from "@/components/feature/CountrySelectField";
import { useTheme } from "@/hooks/useTheme";
import { spacing } from "@/lib/theme";
import { PURPOSE_LABELS } from "@/lib/visa-rules";
import type { CommunityEntry, TravelPurpose } from "@/types";

const PURPOSES: TravelPurpose[] = ["tourist", "business", "student", "family"];

interface AddExperienceModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (entry: Omit<CommunityEntry, "id" | "isUserSubmitted">) => void;
}

export function AddExperienceModal({ visible, onClose, onSubmit }: AddExperienceModalProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  const [countryCode, setCountryCode] = useState<string | undefined>();
  const [consulate, setConsulate] = useState("");
  const [purpose, setPurpose] = useState<TravelPurpose>("tourist");
  const [processingDays, setProcessingDays] = useState("");
  const [result, setResult] = useState<"approved" | "rejected">("approved");

  const canSubmit = Boolean(countryCode && consulate.trim() && processingDays.trim());

  const reset = () => {
    setCountryCode(undefined);
    setConsulate("");
    setPurpose("tourist");
    setProcessingDays("");
    setResult("approved");
  };

  const handleSubmit = () => {
    if (!countryCode || !canSubmit) return;
    onSubmit({
      countryCode,
      consulate: consulate.trim(),
      purpose,
      processingDays: Number(processingDays) || 0,
      result,
      submittedDate: new Date().toISOString(),
    });
    reset();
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
          <Text style={[theme.typography.titleMd, { color: theme.colors.onSurface }]}>Deneyimini Ekle</Text>
          <View style={{ width: 24 }} />
        </View>

        <ScrollView contentContainerStyle={{ padding: spacing.lg, gap: spacing.md }} keyboardShouldPersistTaps="handled">
          <CountrySelectField label="Ülke" value={countryCode} onChange={setCountryCode} />
          <Input
            label="Konsolosluk / Merkez"
            placeholder="Örn. İstanbul Konsolosluğu"
            value={consulate}
            onChangeText={setConsulate}
          />
          <View>
            <Text style={[theme.typography.bodyMd, { color: theme.colors.onSurface, fontWeight: "600", marginBottom: spacing.xxs }]}>
              Seyahat Amacı
            </Text>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing.xxs }}>
              {PURPOSES.map((p) => (
                <Chip key={p} label={PURPOSE_LABELS[p]} selected={purpose === p} onPress={() => setPurpose(p)} />
              ))}
            </View>
          </View>
          <Input
            label="İşlem Süresi (gün)"
            placeholder="Örn. 14"
            keyboardType="number-pad"
            value={processingDays}
            onChangeText={setProcessingDays}
          />
          <View>
            <Text style={[theme.typography.bodyMd, { color: theme.colors.onSurface, fontWeight: "600", marginBottom: spacing.xxs }]}>
              Sonuç
            </Text>
            <View style={{ flexDirection: "row", gap: spacing.xxs }}>
              <Chip label="Onaylandı" selected={result === "approved"} onPress={() => setResult("approved")} />
              <Chip label="Reddedildi" selected={result === "rejected"} onPress={() => setResult("rejected")} />
            </View>
          </View>

          <Button label="Paylaş" disabled={!canSubmit} onPress={handleSubmit} />
        </ScrollView>
      </View>
    </Modal>
  );
}

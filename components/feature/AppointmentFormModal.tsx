import { useEffect, useState } from "react";
import { Modal, Pressable, ScrollView, Switch, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Chip } from "@/components/ui/Chip";
import { useTheme } from "@/hooks/useTheme";
import { formatDate } from "@/lib/date";
import { spacing } from "@/lib/theme";
import type { Appointment } from "@/types";

const TIME_SLOTS = ["09:00", "09:30", "10:00", "10:30", "11:00", "13:00", "13:30", "14:00", "14:30", "15:00"];

interface AppointmentFormModalProps {
  visible: boolean;
  dateIso: string | null;
  initial?: Appointment | null;
  defaultLocation?: string;
  onClose: () => void;
  onSave: (values: { time: string; location: string; consulate: string; notifyNewSlots: boolean }) => void;
}

export function AppointmentFormModal({
  visible,
  dateIso,
  initial,
  defaultLocation,
  onClose,
  onSave,
}: AppointmentFormModalProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  const [time, setTime] = useState(initial?.time ?? "10:00");
  const [location, setLocation] = useState(initial?.location ?? defaultLocation ?? "");
  const [consulate, setConsulate] = useState(initial?.consulate ?? "");
  const [notify, setNotify] = useState(initial?.notifyNewSlots ?? true);

  useEffect(() => {
    if (visible) {
      setTime(initial?.time ?? "10:00");
      setLocation(initial?.location ?? defaultLocation ?? "");
      setConsulate(initial?.consulate ?? "");
      setNotify(initial?.notifyNewSlots ?? true);
    }
  }, [visible, initial, defaultLocation]);

  const canSave = Boolean(dateIso && time && location.trim() && consulate.trim());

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
          <Text style={[theme.typography.titleMd, { color: theme.colors.onSurface }]}>
            {initial ? "Randevuyu Düzenle" : "Randevu Ekle"}
          </Text>
          <View style={{ width: 24 }} />
        </View>

        <ScrollView contentContainerStyle={{ padding: spacing.lg, gap: spacing.md }}>
          <View>
            <Text style={[theme.typography.bodyMd, { color: theme.colors.onSurface, fontWeight: "600", marginBottom: spacing.xxs }]}>
              Tarih
            </Text>
            <Text style={[theme.typography.bodyLg, { color: theme.colors.primaryContainer, fontWeight: "700" }]}>
              {dateIso ? formatDate(dateIso) : "Takvimden bir gün seçin"}
            </Text>
          </View>

          <View>
            <Text style={[theme.typography.bodyMd, { color: theme.colors.onSurface, fontWeight: "600", marginBottom: spacing.xxs }]}>
              Saat
            </Text>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing.xxs }}>
              {TIME_SLOTS.map((slot) => (
                <Chip key={slot} label={slot} selected={time === slot} onPress={() => setTime(slot)} />
              ))}
            </View>
          </View>

          <Input
            label="Konsolosluk / Merkez"
            placeholder="Örn. Almanya Konsolosluğu"
            leftIcon="business-outline"
            value={consulate}
            onChangeText={setConsulate}
          />
          <Input
            label="Adres / Şube"
            placeholder="Örn. VFS Global İstanbul Merkezi"
            leftIcon="location-outline"
            value={location}
            onChangeText={setLocation}
          />

          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              backgroundColor: theme.colors.surfaceContainerLow,
              borderRadius: 12,
              padding: spacing.sm + 2,
            }}
          >
            <View style={{ flex: 1, marginRight: spacing.sm }}>
              <Text style={[theme.typography.bodyMd, { color: theme.colors.onSurface, fontWeight: "600" }]}>
                Randevu Hatırlatıcısı
              </Text>
              <Text style={[theme.typography.bodySm, { color: theme.colors.onSurfaceVariant }]}>
                Randevudan 1 gün önce bildirim gönderilsin.
              </Text>
            </View>
            <Switch
              value={notify}
              onValueChange={setNotify}
              trackColor={{ false: theme.colors.outlineVariant, true: theme.colors.primaryContainer }}
              thumbColor={theme.colors.surfaceContainerLowest}
            />
          </View>

          <Button
            label="Kaydet"
            disabled={!canSave}
            onPress={() => onSave({ time, location, consulate, notifyNewSlots: notify })}
          />
        </ScrollView>
      </View>
    </Modal>
  );
}

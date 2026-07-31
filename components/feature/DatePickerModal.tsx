import { useState } from "react";
import { Modal, Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Button } from "@/components/ui/Button";
import { CalendarMonth } from "@/components/feature/CalendarMonth";
import { useTheme } from "@/hooks/useTheme";
import { spacing } from "@/lib/theme";

interface DatePickerModalProps {
  visible: boolean;
  title: string;
  initialDateIso?: string;
  onConfirm: (dateIso: string) => void;
  onClose: () => void;
}

export function DatePickerModal({ visible, title, initialDateIso, onConfirm, onClose }: DatePickerModalProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const base = initialDateIso ? new Date(initialDateIso) : new Date();

  const [year, setYear] = useState(base.getFullYear());
  const [month, setMonth] = useState(base.getMonth());
  const [selected, setSelected] = useState<string | undefined>(initialDateIso);

  return (
    <Modal visible={visible} animationType="fade" transparent onRequestClose={onClose}>
      <Pressable
        style={{ flex: 1, backgroundColor: theme.colors.overlay, justifyContent: "center" }}
        onPress={onClose}
      >
        <Pressable
          onPress={(e) => e.stopPropagation()}
          style={{
            marginHorizontal: spacing.lg,
            backgroundColor: theme.colors.surfaceContainerLowest,
            borderRadius: 20,
            padding: spacing.lg,
            marginTop: insets.top,
          }}
        >
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: spacing.sm }}>
            <Text style={[theme.typography.titleMd, { color: theme.colors.onSurface }]}>{title}</Text>
            <Pressable onPress={onClose} hitSlop={8}>
              <Ionicons name="close" size={20} color={theme.colors.onSurface} />
            </Pressable>
          </View>
          <CalendarMonth
            year={year}
            month={month}
            selectedDateIso={selected}
            onSelectDate={setSelected}
            onChangeMonth={(y, m) => {
              setYear(y);
              setMonth(m);
            }}
          />
          <View style={{ marginTop: spacing.md }}>
            <Button
              label="Tarihi Kaydet"
              disabled={!selected}
              onPress={() => selected && onConfirm(selected)}
            />
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

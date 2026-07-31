import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { useTheme } from "@/hooks/useTheme";
import { radius, spacing } from "@/lib/theme";

interface SelectableRowProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  selected: boolean;
  onPress: () => void;
}

export function SelectableRow({ icon, label, selected, onPress }: SelectableRowProps) {
  const theme = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={() => {
        Haptics.selectionAsync().catch(() => {});
        onPress();
      }}
      style={({ pressed }) => ({
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.sm,
        borderWidth: selected ? 2 : 1,
        borderColor: selected ? theme.colors.primaryContainer : theme.colors.cardBorder,
        backgroundColor: selected ? theme.colors.surfaceContainerLow : theme.colors.card,
        borderRadius: radius.lg,
        paddingVertical: spacing.sm + 2,
        paddingHorizontal: spacing.sm + 2,
        opacity: pressed ? 0.85 : 1,
      })}
    >
      <Ionicons name={icon} size={22} color={theme.colors.primaryContainer} />
      <Text style={[theme.typography.bodyLg, { color: theme.colors.onSurface, flex: 1 }]}>{label}</Text>
      <Ionicons
        name={selected ? "radio-button-on" : "radio-button-off"}
        size={20}
        color={selected ? theme.colors.primaryContainer : theme.colors.outline}
      />
    </Pressable>
  );
}

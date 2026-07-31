import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { useTheme } from "@/hooks/useTheme";
import { radius, spacing } from "@/lib/theme";

interface SelectableCardProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  selected: boolean;
  onPress: () => void;
}

export function SelectableCard({ icon, label, selected, onPress }: SelectableCardProps) {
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
        borderWidth: selected ? 2 : 1,
        borderColor: selected ? theme.colors.primaryContainer : theme.colors.cardBorder,
        backgroundColor: selected ? theme.colors.surfaceContainerLow : theme.colors.card,
        borderRadius: radius.xl,
        paddingVertical: spacing.md,
        alignItems: "center",
        justifyContent: "center",
        gap: spacing.xxs,
        opacity: pressed ? 0.85 : 1,
      })}
    >
      {selected ? (
        <View style={{ position: "absolute", top: spacing.xs, right: spacing.xs }}>
          <Ionicons name="checkmark-circle" size={20} color={theme.colors.primaryContainer} />
        </View>
      ) : null}
      <Ionicons name={icon} size={28} color={theme.colors.primaryContainer} />
      <Text style={[theme.typography.bodyLg, { color: theme.colors.onSurface, fontWeight: "600" }]}>
        {label}
      </Text>
    </Pressable>
  );
}

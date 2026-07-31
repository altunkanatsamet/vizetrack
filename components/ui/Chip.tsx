import { Pressable, Text } from "react-native";
import * as Haptics from "expo-haptics";

import { useTheme } from "@/hooks/useTheme";
import { radius, spacing } from "@/lib/theme";

interface ChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  icon?: React.ReactNode;
}

export function Chip({ label, selected = false, onPress, icon }: ChipProps) {
  const theme = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={() => {
        Haptics.selectionAsync().catch(() => {});
        onPress?.();
      }}
      style={({ pressed }) => ({
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.xxs,
        paddingHorizontal: spacing.sm + 2,
        paddingVertical: spacing.xxs + 2,
        borderRadius: radius.full,
        backgroundColor: selected ? theme.colors.primaryContainer : theme.colors.surfaceContainerLow,
        borderWidth: selected ? 0 : 1,
        borderColor: theme.colors.cardBorder,
        opacity: pressed ? 0.8 : 1,
      })}
    >
      {icon}
      <Text
        style={[
          theme.typography.labelMd,
          { color: selected ? theme.colors.onPrimary : theme.colors.onSurfaceVariant },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

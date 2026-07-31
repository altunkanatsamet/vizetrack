import { Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useTheme } from "@/hooks/useTheme";
import { radius, shadows, spacing } from "@/lib/theme";

interface FabProps {
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
  bottomOffset?: number;
}

export function Fab({ icon, onPress, bottomOffset = 0 }: FabProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Vize Asistanı"
      onPress={() => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
        onPress();
      }}
      style={({ pressed }) => [
        shadows.lg,
        {
          position: "absolute",
          right: spacing.lg,
          bottom: insets.bottom + bottomOffset + spacing.md,
          width: 56,
          height: 56,
          borderRadius: radius.full,
          backgroundColor: theme.colors.primaryContainer,
          alignItems: "center",
          justifyContent: "center",
          transform: [{ scale: pressed ? 0.94 : 1 }],
        },
      ]}
    >
      <Ionicons name={icon} size={26} color={theme.colors.onPrimary} />
    </Pressable>
  );
}

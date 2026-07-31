import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { useTheme } from "@/hooks/useTheme";
import { radius, spacing } from "@/lib/theme";

interface QuickAccessButtonProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress: () => void;
}

export function QuickAccessButton({ icon, label, onPress }: QuickAccessButtonProps) {
  const theme = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => {
        Haptics.selectionAsync().catch(() => {});
        onPress();
      }}
      style={({ pressed }) => ({
        flex: 1,
        alignItems: "center",
        gap: spacing.xxs,
        paddingVertical: spacing.sm + 2,
        borderRadius: radius.lg,
        borderWidth: 1,
        borderColor: theme.colors.cardBorder,
        backgroundColor: pressed ? theme.colors.surfaceContainerLow : theme.colors.card,
      })}
    >
      <View
        style={{
          width: 40,
          height: 40,
          borderRadius: 20,
          backgroundColor: theme.colors.surfaceContainerLow,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Ionicons name={icon} size={20} color={theme.colors.primaryContainer} />
      </View>
      <Text style={[theme.typography.labelMd, { color: theme.colors.onSurface }]}>{label}</Text>
    </Pressable>
  );
}

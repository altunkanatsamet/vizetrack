import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { useTheme } from "@/hooks/useTheme";
import { spacing } from "@/lib/theme";

interface SettingsRowProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  subtitle?: string;
  onPress?: () => void;
  trailing?: React.ReactNode;
  showChevron?: boolean;
}

export function SettingsRow({ icon, label, subtitle, onPress, trailing, showChevron = true }: SettingsRowProps) {
  const theme = useTheme();

  const content = (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.sm,
        paddingVertical: spacing.sm + 2,
        paddingHorizontal: spacing.sm + 2,
      }}
    >
      <Ionicons name={icon} size={20} color={theme.colors.onSurfaceVariant} />
      <View style={{ flex: 1 }}>
        <Text style={[theme.typography.bodyLg, { color: theme.colors.onSurface }]}>{label}</Text>
        {subtitle ? (
          <Text style={[theme.typography.bodySm, { color: theme.colors.onSurfaceVariant }]}>{subtitle}</Text>
        ) : null}
      </View>
      {trailing ?? (showChevron && onPress ? (
        <Ionicons name="chevron-forward" size={18} color={theme.colors.onSurfaceVariant} />
      ) : null)}
    </View>
  );

  if (!onPress) return content;

  return (
    <Pressable
      onPress={() => {
        Haptics.selectionAsync().catch(() => {});
        onPress();
      }}
      style={({ pressed }) => ({ backgroundColor: pressed ? theme.colors.surfaceContainerLow : "transparent" })}
    >
      {content}
    </Pressable>
  );
}

import { Text, View } from "react-native";

import { useTheme } from "@/hooks/useTheme";
import { radius, spacing } from "@/lib/theme";

interface ProgressBarProps {
  progress: number;
  showLabel?: boolean;
}

export function ProgressBar({ progress, showLabel = true }: ProgressBarProps) {
  const theme = useTheme();
  const clamped = Math.max(0, Math.min(100, progress));

  return (
    <View>
      {showLabel ? (
        <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: spacing.xxs }}>
          <Text style={[theme.typography.bodySm, { color: theme.colors.onSurfaceVariant }]}>
            Genel İlerleme
          </Text>
          <Text style={[theme.typography.bodySm, { color: theme.colors.onSurface, fontWeight: "700" }]}>
            %{clamped}
          </Text>
        </View>
      ) : null}
      <View
        style={{
          height: 8,
          borderRadius: radius.full,
          backgroundColor: theme.colors.surfaceContainerHigh,
          overflow: "hidden",
        }}
      >
        <View
          style={{
            width: `${clamped}%`,
            height: "100%",
            borderRadius: radius.full,
            backgroundColor: theme.colors.primaryContainer,
          }}
        />
      </View>
    </View>
  );
}

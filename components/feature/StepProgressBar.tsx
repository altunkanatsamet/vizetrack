import { Text, View } from "react-native";

import { useTheme } from "@/hooks/useTheme";
import { radius, spacing } from "@/lib/theme";

interface StepProgressBarProps {
  step: number;
  totalSteps: number;
  label: string;
}

export function StepProgressBar({ step, totalSteps, label }: StepProgressBarProps) {
  const theme = useTheme();

  return (
    <View style={{ paddingHorizontal: spacing.lg, paddingTop: spacing.sm }}>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginBottom: spacing.xs,
        }}
      >
        <Text style={[theme.typography.labelMd, { color: theme.colors.onSurface }]}>
          ADIM {step + 1} / {totalSteps}
        </Text>
        <Text style={[theme.typography.labelMd, { color: theme.colors.onSurfaceVariant }]}>
          {label}
        </Text>
      </View>
      <View style={{ flexDirection: "row", gap: spacing.xxs }}>
        {Array.from({ length: totalSteps }).map((_, i) => (
          <View
            key={i}
            style={{
              flex: 1,
              height: 4,
              borderRadius: radius.full,
              backgroundColor: i <= step ? theme.colors.primaryContainer : theme.colors.surfaceContainerHigh,
            }}
          />
        ))}
      </View>
    </View>
  );
}

import { Text, View } from "react-native";

import { useTheme } from "@/hooks/useTheme";
import { radius, spacing } from "@/lib/theme";
import type { DocumentStatus } from "@/types";

export type BadgeTone = "success" | "error" | "warning" | "neutral" | "primary";

interface BadgeProps {
  label: string;
  tone?: BadgeTone;
}

export function Badge({ label, tone = "neutral" }: BadgeProps) {
  const theme = useTheme();

  const tones: Record<BadgeTone, { bg: string; fg: string }> = {
    success: { bg: theme.colors.successContainer, fg: theme.colors.onSuccessContainer },
    error: { bg: theme.colors.errorContainer, fg: theme.colors.onErrorContainer },
    warning: { bg: theme.colors.warningContainer, fg: theme.colors.onWarningContainer },
    neutral: { bg: theme.colors.surfaceContainerHigh, fg: theme.colors.onSurfaceVariant },
    primary: { bg: theme.colors.surfaceContainerHigh, fg: theme.colors.primaryContainer },
  };
  const { bg, fg } = tones[tone];

  return (
    <View
      style={{
        backgroundColor: bg,
        borderRadius: radius.sm,
        paddingHorizontal: spacing.xs,
        paddingVertical: 3,
        alignSelf: "flex-start",
      }}
    >
      <Text style={[theme.typography.labelSm, { color: fg }]}>{label}</Text>
    </View>
  );
}

const STATUS_TONE: Record<DocumentStatus, BadgeTone> = {
  complete: "success",
  missing: "error",
  expiring: "warning",
};

const STATUS_LABEL: Record<DocumentStatus, string> = {
  complete: "Tamamlandı",
  missing: "Eksik",
  expiring: "Süresi Geçiyor",
};

export function DocumentStatusBadge({ status }: { status: DocumentStatus }) {
  return <Badge label={STATUS_LABEL[status]} tone={STATUS_TONE[status]} />;
}

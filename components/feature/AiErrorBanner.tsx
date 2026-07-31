import { Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { Button } from "@/components/ui/Button";
import { useTheme } from "@/hooks/useTheme";
import { radius, spacing } from "@/lib/theme";
import type { AiErrorKind } from "@/types";

const ICONS: Record<AiErrorKind, keyof typeof Ionicons.glyphMap> = {
  network: "cloud-offline-outline",
  missing_key: "key-outline",
  rate_limit: "hourglass-outline",
  unknown: "alert-circle-outline",
};

interface AiErrorBannerProps {
  kind: AiErrorKind;
  message: string;
  onRetry?: () => void;
}

export function AiErrorBanner({ kind, message, onRetry }: AiErrorBannerProps) {
  const theme = useTheme();

  return (
    <View
      style={{
        backgroundColor: theme.colors.errorContainer,
        borderRadius: radius.lg,
        padding: spacing.sm + 2,
        gap: spacing.xs,
      }}
    >
      <View style={{ flexDirection: "row", gap: spacing.xs }}>
        <Ionicons name={ICONS[kind]} size={20} color={theme.colors.onErrorContainer} />
        <Text style={[theme.typography.bodyMd, { color: theme.colors.onErrorContainer, flex: 1 }]}>
          {message}
        </Text>
      </View>
      {onRetry ? (
        <Button label="Tekrar Dene" variant="secondary" size="md" onPress={onRetry} />
      ) : null}
    </View>
  );
}

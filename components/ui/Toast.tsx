import { useEffect } from "react";
import { StyleSheet, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Animated, {
  FadeInDown,
  FadeOutDown,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useTheme } from "@/hooks/useTheme";
import { radius, spacing } from "@/lib/theme";
import { useToastStore, type ToastVariant } from "@/store/toastStore";

const ICONS: Record<ToastVariant, keyof typeof Ionicons.glyphMap> = {
  success: "checkmark-circle",
  error: "alert-circle",
  info: "information-circle",
};

export function ToastHost() {
  const toast = useToastStore((s) => s.toast);
  const hide = useToastStore((s) => s.hide);
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(hide, 2600);
    return () => clearTimeout(timer);
  }, [toast, hide]);

  if (!toast) return null;

  const tones: Record<ToastVariant, { bg: string; fg: string }> = {
    success: { bg: theme.colors.successContainer, fg: theme.colors.onSuccessContainer },
    error: { bg: theme.colors.errorContainer, fg: theme.colors.onErrorContainer },
    info: { bg: theme.colors.inverseSurface, fg: theme.colors.inverseOnSurface },
  };
  const tone = tones[toast.variant];

  return (
    <Animated.View
      entering={FadeInDown.springify().damping(16)}
      exiting={FadeOutDown}
      pointerEvents="none"
      style={[
        styles.container,
        {
          bottom: insets.bottom + 88,
          backgroundColor: tone.bg,
          borderRadius: radius.md,
        },
      ]}
    >
      <Ionicons name={ICONS[toast.variant]} size={18} color={tone.fg} />
      <Text style={[theme.typography.bodyMd, { color: tone.fg, flexShrink: 1 }]}>
        {toast.message}
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    left: spacing.lg,
    right: spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.sm,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 4,
  },
});

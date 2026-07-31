import { Modal as RNModal, Pressable, Text, View } from "react-native";

import { useTheme } from "@/hooks/useTheme";
import { radius, spacing } from "@/lib/theme";
import { Button } from "@/components/ui/Button";

interface ConfirmModalProps {
  visible: boolean;
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmModal({
  visible,
  title,
  description,
  confirmLabel = "Onayla",
  cancelLabel = "Vazgeç",
  destructive = false,
  loading = false,
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  const theme = useTheme();

  return (
    <RNModal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <Pressable
        style={{ flex: 1, backgroundColor: theme.colors.overlay, justifyContent: "center" }}
        onPress={onCancel}
      >
        <Pressable
          onPress={(e) => e.stopPropagation()}
          style={{
            marginHorizontal: spacing.lg,
            backgroundColor: theme.colors.surfaceContainerLowest,
            borderRadius: radius.xl,
            padding: spacing.lg,
            gap: spacing.sm,
          }}
        >
          <Text style={[theme.typography.headlineSm, { color: theme.colors.onSurface }]}>
            {title}
          </Text>
          {description ? (
            <Text style={[theme.typography.bodyMd, { color: theme.colors.onSurfaceVariant }]}>
              {description}
            </Text>
          ) : null}
          <View style={{ flexDirection: "row", gap: spacing.xs, marginTop: spacing.sm }}>
            <View style={{ flex: 1 }}>
              <Button label={cancelLabel} variant="secondary" onPress={onCancel} disabled={loading} />
            </View>
            <View style={{ flex: 1 }}>
              <Button
                label={confirmLabel}
                variant={destructive ? "destructive" : "primary"}
                onPress={onConfirm}
                loading={loading}
              />
            </View>
          </View>
        </Pressable>
      </Pressable>
    </RNModal>
  );
}

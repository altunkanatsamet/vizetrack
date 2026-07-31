import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { DocumentStatusBadge } from "@/components/ui/Badge";
import { useTheme } from "@/hooks/useTheme";
import { radius, spacing } from "@/lib/theme";
import type { DocumentItem } from "@/types";

interface DocumentRowProps {
  document: DocumentItem;
  onPress: () => void;
}

export function DocumentRow({ document, onPress }: DocumentRowProps) {
  const theme = useTheme();

  const accentColor =
    document.status === "missing"
      ? theme.colors.error
      : document.status === "expiring"
      ? theme.colors.warning
      : "transparent";

  const trailingIcon =
    document.status === "complete"
      ? "checkmark-circle"
      : document.status === "expiring"
      ? "refresh-circle"
      : "cloud-upload-outline";

  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => {
        Haptics.selectionAsync().catch(() => {});
        onPress();
      }}
      style={({ pressed }) => ({
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.sm,
        backgroundColor: pressed ? theme.colors.surfaceContainerLow : theme.colors.card,
        borderRadius: radius.lg,
        borderLeftWidth: 3,
        borderLeftColor: accentColor,
        borderWidth: 1,
        borderColor: theme.colors.cardBorder,
        padding: spacing.sm + 2,
      })}
    >
      <View style={{ flex: 1, gap: 4 }}>
        <Text style={[theme.typography.bodyLg, { color: theme.colors.onSurface, fontWeight: "600" }]}>
          {document.title}
        </Text>
        <DocumentStatusBadge status={document.status} />
      </View>
      <Ionicons
        name={trailingIcon}
        size={24}
        color={
          document.status === "complete"
            ? theme.colors.onSurface
            : document.status === "expiring"
            ? theme.colors.warning
            : theme.colors.primaryContainer
        }
      />
    </Pressable>
  );
}

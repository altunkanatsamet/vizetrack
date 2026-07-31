import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { useTheme } from "@/hooks/useTheme";
import { formatDate } from "@/lib/date";
import { spacing } from "@/lib/theme";
import type { TimelineStep } from "@/types";

interface TimelineStepItemProps {
  step: TimelineStep;
  isLast: boolean;
  onEditDate: () => void;
}

export function TimelineStepItem({ step, isLast, onEditDate }: TimelineStepItemProps) {
  const theme = useTheme();

  const circleColor =
    step.status === "completed"
      ? theme.colors.primaryContainer
      : step.status === "active"
      ? theme.colors.secondaryContainer
      : theme.colors.surfaceContainerHigh;

  const iconName = step.status === "completed" ? "checkmark" : step.status === "active" ? "time" : "ellipse-outline";
  const iconColor = step.status === "upcoming" ? theme.colors.onSurfaceVariant : theme.colors.onPrimary;

  return (
    <View style={{ flexDirection: "row", gap: spacing.sm }}>
      <View style={{ alignItems: "center" }}>
        <View
          style={{
            width: 36,
            height: 36,
            borderRadius: 18,
            backgroundColor: circleColor,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Ionicons name={iconName} size={18} color={step.status === "active" ? theme.colors.onSecondaryContainer : iconColor} />
        </View>
        {!isLast ? (
          <View style={{ width: 2, flex: 1, backgroundColor: theme.colors.outlineVariant, marginVertical: 4 }} />
        ) : null}
      </View>
      <Pressable onPress={onEditDate} style={{ flex: 1, paddingBottom: spacing.lg }}>
        <Text
          style={[
            theme.typography.bodyLg,
            { color: theme.colors.onSurface, fontWeight: "700" },
          ]}
        >
          {step.title}
        </Text>
        {step.date ? (
          <Text style={[theme.typography.bodySm, { color: theme.colors.primaryContainer, marginTop: 2 }]}>
            {formatDate(step.date)}
          </Text>
        ) : (
          <Text style={[theme.typography.bodySm, { color: theme.colors.onSurfaceVariant, marginTop: 2 }]}>
            Tarih belirtilmedi · düzenlemek için dokunun
          </Text>
        )}
        <Text style={[theme.typography.bodyMd, { color: theme.colors.onSurfaceVariant, marginTop: 4 }]}>
          {step.description}
        </Text>
      </Pressable>
    </View>
  );
}

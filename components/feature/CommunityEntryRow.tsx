import { Text, View } from "react-native";

import { Badge } from "@/components/ui/Badge";
import { useTheme } from "@/hooks/useTheme";
import { findCountry } from "@/lib/countries";
import { formatDate } from "@/lib/date";
import { spacing, radius } from "@/lib/theme";
import { PURPOSE_LABELS } from "@/lib/visa-rules";
import type { CommunityEntry } from "@/types";

export function CommunityEntryRow({ entry }: { entry: CommunityEntry }) {
  const theme = useTheme();
  const country = findCountry(entry.countryCode);

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.sm,
        paddingVertical: spacing.sm,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.outlineVariant,
      }}
    >
      <View
        style={{
          width: 44,
          height: 44,
          borderRadius: radius.md,
          backgroundColor: theme.colors.surfaceContainerLow,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Text style={{ fontSize: 20 }}>{country?.flag ?? "🌍"}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={[theme.typography.bodyLg, { color: theme.colors.onSurface, fontWeight: "700" }]}>
          {country?.name ?? entry.countryCode}
        </Text>
        <Text style={[theme.typography.bodySm, { color: theme.colors.onSurfaceVariant }]}>
          {entry.consulate} · {PURPOSE_LABELS[entry.purpose]}
        </Text>
        <Text style={[theme.typography.bodySm, { color: theme.colors.onSurfaceVariant }]}>
          {formatDate(entry.submittedDate)} · {entry.processingDays} gün
        </Text>
      </View>
      <Badge
        label={entry.result === "approved" ? "Onaylandı" : "Reddedildi"}
        tone={entry.result === "approved" ? "success" : "error"}
      />
    </View>
  );
}

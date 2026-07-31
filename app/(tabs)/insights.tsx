import { useMemo, useState } from "react";
import { FlatList, Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { EmptyState } from "@/components/ui/EmptyState";
import { Fab } from "@/components/ui/Fab";
import { Screen } from "@/components/ui/Screen";
import { TopBar } from "@/components/ui/TopBar";
import { AddExperienceModal } from "@/components/feature/AddExperienceModal";
import { CommunityEntryRow } from "@/components/feature/CommunityEntryRow";
import { useTheme } from "@/hooks/useTheme";
import { findCountry } from "@/lib/countries";
import { spacing } from "@/lib/theme";
import { computeCommunityStats, useCommunityStore } from "@/store/communityStore";
import { useToastStore } from "@/store/toastStore";

export default function InsightsScreen() {
  const theme = useTheme();
  const entries = useCommunityStore((s) => s.entries);
  const addEntry = useCommunityStore((s) => s.addEntry);
  const showToast = useToastStore((s) => s.show);

  const [filterVisible, setFilterVisible] = useState(false);
  const [countryFilter, setCountryFilter] = useState<string | null>(null);
  const [formVisible, setFormVisible] = useState(false);

  const countryOptions = useMemo(() => {
    const codes = Array.from(new Set(entries.map((e) => e.countryCode)));
    return codes.map((code) => findCountry(code)).filter((c): c is NonNullable<typeof c> => Boolean(c));
  }, [entries]);

  const filteredEntries = useMemo(
    () => (countryFilter ? entries.filter((e) => e.countryCode === countryFilter) : entries),
    [entries, countryFilter]
  );

  const stats = computeCommunityStats(filteredEntries);

  return (
    <Screen>
      <TopBar />
      <FlatList
        data={filteredEntries}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: spacing.lg, paddingBottom: spacing.xxxl + spacing.xl, gap: spacing.xs }}
        ListHeaderComponent={
          <View style={{ gap: spacing.md, marginBottom: spacing.sm }}>
            <View>
              <Text style={[theme.typography.headlineMd, { color: theme.colors.onSurface }]}>
                Topluluk İstatistikleri
              </Text>
              <Text style={[theme.typography.bodyMd, { color: theme.colors.onSurfaceVariant, marginTop: 2 }]}>
                Gerçek kullanıcı deneyimlerine dayalı güncel vize süreç verileri.
              </Text>
            </View>

            <Card>
              <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" }}>
                <View
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 12,
                    backgroundColor: theme.colors.surfaceContainerLow,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Ionicons name="time-outline" size={20} color={theme.colors.primaryContainer} />
                </View>
              </View>
              <Text style={[theme.typography.bodyMd, { color: theme.colors.onSurfaceVariant, marginTop: spacing.sm }]}>
                Ortalama İşlem Süresi
              </Text>
              <Text style={[theme.typography.displayLg, { color: theme.colors.onSurface }]}>
                {stats.averageProcessingDays} gün
              </Text>
              <Text style={[theme.typography.bodySm, { color: theme.colors.onSurfaceVariant, marginTop: 2 }]}>
                {stats.total} başvuruya dayanmaktadır
              </Text>
            </Card>

            <Card>
              <View
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  backgroundColor: theme.colors.surfaceContainerLow,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Ionicons name="shield-checkmark-outline" size={20} color={theme.colors.primaryContainer} />
              </View>
              <Text style={[theme.typography.bodyMd, { color: theme.colors.onSurfaceVariant, marginTop: spacing.sm }]}>
                Onay Oranı
              </Text>
              <Text style={[theme.typography.displayLg, { color: theme.colors.onSurface }]}>
                %{stats.approvalRate}
              </Text>
            </Card>

            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
              <Text style={[theme.typography.titleMd, { color: theme.colors.onSurface }]}>Son Başvurular</Text>
              <Pressable
                onPress={() => setFilterVisible((v) => !v)}
                style={{ flexDirection: "row", alignItems: "center", gap: 4 }}
                hitSlop={8}
              >
                <Text style={[theme.typography.bodyMd, { color: theme.colors.primaryContainer, fontWeight: "600" }]}>
                  Filtrele
                </Text>
                <Ionicons name="filter" size={16} color={theme.colors.primaryContainer} />
              </Pressable>
            </View>

            {filterVisible ? (
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing.xxs }}>
                <Chip label="Tümü" selected={countryFilter === null} onPress={() => setCountryFilter(null)} />
                {countryOptions.map((c) => (
                  <Chip
                    key={c.code}
                    label={`${c.flag} ${c.name}`}
                    selected={countryFilter === c.code}
                    onPress={() => setCountryFilter(c.code)}
                  />
                ))}
              </View>
            ) : null}
          </View>
        }
        renderItem={({ item }) => <CommunityEntryRow entry={item} />}
        ListEmptyComponent={
          <EmptyState
            icon="people-outline"
            title="Bu filtrede veri yok"
            description="Farklı bir ülke seçmeyi deneyin."
          />
        }
      />

      <Fab icon="add" onPress={() => setFormVisible(true)} />

      <AddExperienceModal
        visible={formVisible}
        onClose={() => setFormVisible(false)}
        onSubmit={(entry) => {
          addEntry(entry);
          setFormVisible(false);
          showToast("Deneyiminiz paylaşıldı, teşekkürler!", "success");
        }}
      />
    </Screen>
  );
}

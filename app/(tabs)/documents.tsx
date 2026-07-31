import { useMemo, useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import { Chip } from "@/components/ui/Chip";
import { EmptyState } from "@/components/ui/EmptyState";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Screen } from "@/components/ui/Screen";
import { TopBar } from "@/components/ui/TopBar";
import { DocumentRow } from "@/components/feature/DocumentRow";
import { useTheme } from "@/hooks/useTheme";
import { spacing } from "@/lib/theme";
import { CATEGORY_LABELS } from "@/lib/visa-rules";
import { documentProgress, useDocumentStore } from "@/store/documentStore";
import type { DocumentCategory, DocumentItem } from "@/types";

type Filter = "all" | "missing" | "complete";

const CATEGORY_ORDER: DocumentCategory[] = ["personal", "financial", "travel", "employment"];

const CATEGORY_ICON: Record<DocumentCategory, keyof typeof Ionicons.glyphMap> = {
  personal: "person",
  financial: "wallet",
  travel: "airplane",
  employment: "briefcase",
};

export default function DocumentsScreen() {
  const theme = useTheme();
  const documents = useDocumentStore((s) => s.documents);
  const [filter, setFilter] = useState<Filter>("all");

  const progress = documentProgress(documents);

  const filtered = useMemo(() => {
    if (filter === "all") return documents;
    if (filter === "missing") return documents.filter((d) => d.status !== "complete");
    return documents.filter((d) => d.status === "complete");
  }, [documents, filter]);

  const grouped = useMemo(() => {
    const map = new Map<DocumentCategory, DocumentItem[]>();
    for (const category of CATEGORY_ORDER) map.set(category, []);
    for (const doc of filtered) {
      map.get(doc.category)?.push(doc);
    }
    return map;
  }, [filtered]);

  return (
    <Screen>
      <TopBar />
      <ScrollView contentContainerStyle={{ padding: spacing.lg, paddingBottom: spacing.xxxl, gap: spacing.md }}>
        <View>
          <Text style={[theme.typography.headlineMd, { color: theme.colors.onSurface }]}>Belge Listesi</Text>
          <Text style={[theme.typography.bodyMd, { color: theme.colors.onSurfaceVariant, marginTop: 2 }]}>
            Vize başvurunuz için gerekli belgeleri buradan takip edebilirsiniz.
          </Text>
        </View>

        <ProgressBar progress={progress} />

        <View style={{ flexDirection: "row", gap: spacing.xs }}>
          <Chip label="Tümü" selected={filter === "all"} onPress={() => setFilter("all")} />
          <Chip label="Eksik" selected={filter === "missing"} onPress={() => setFilter("missing")} />
          <Chip label="Tamamlanan" selected={filter === "complete"} onPress={() => setFilter("complete")} />
        </View>

        {documents.length === 0 ? (
          <EmptyState
            icon="document-text-outline"
            title="Henüz belge listesi yok"
            description="Onboarding tamamlandığında belge listeniz otomatik oluşturulur."
          />
        ) : filtered.length === 0 ? (
          <EmptyState
            icon="checkmark-done-circle-outline"
            title="Bu filtrede belge yok"
            description="Farklı bir filtre seçmeyi deneyin."
          />
        ) : (
          CATEGORY_ORDER.map((category) => {
            const docs = grouped.get(category) ?? [];
            if (docs.length === 0) return null;
            return (
              <View key={category} style={{ gap: spacing.xs }}>
                <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.xxs }}>
                  <Ionicons name={CATEGORY_ICON[category]} size={18} color={theme.colors.onSurface} />
                  <Text style={[theme.typography.titleMd, { color: theme.colors.onSurface }]}>
                    {CATEGORY_LABELS[category]}
                  </Text>
                </View>
                {docs.map((doc) => (
                  <DocumentRow key={doc.id} document={doc} onPress={() => router.push(`/document/${doc.id}`)} />
                ))}
              </View>
            );
          })
        )}
      </ScrollView>
    </Screen>
  );
}

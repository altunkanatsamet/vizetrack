import { useCallback, useState } from "react";
import { RefreshControl, ScrollView, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { Fab } from "@/components/ui/Fab";
import { ProgressRing } from "@/components/ui/ProgressRing";
import { Screen } from "@/components/ui/Screen";
import { Skeleton } from "@/components/ui/Skeleton";
import { TopBar } from "@/components/ui/TopBar";
import { QuickAccessButton } from "@/components/feature/QuickAccessButton";
import { useTheme } from "@/hooks/useTheme";
import { daysUntil, formatDate } from "@/lib/date";
import { spacing } from "@/lib/theme";
import { findCountry } from "@/lib/countries";
import { PURPOSE_LABELS } from "@/lib/visa-rules";
import { useAuthStore } from "@/store/authStore";
import { useOnboardingStore } from "@/store/onboardingStore";
import { documentProgress, markExpiringDocuments, useDocumentStore } from "@/store/documentStore";
import { useAppointmentStore } from "@/store/appointmentStore";
import { useToastStore } from "@/store/toastStore";

export default function DashboardScreen() {
  const theme = useTheme();
  const user = useAuthStore((s) => s.currentUser);
  const profile = useOnboardingStore((s) => s.profile);
  const documents = useDocumentStore((s) => s.documents);
  const setDocuments = useDocumentStore.setState;
  const appointment = useAppointmentStore((s) => s.appointment);
  const showToast = useToastStore((s) => s.show);

  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setDocuments((state) => ({ documents: markExpiringDocuments(state.documents) }));
      setRefreshing(false);
      showToast("Panel güncellendi.", "success");
    }, 900);
  }, [setDocuments, showToast]);

  if (!profile) {
    return (
      <Screen>
        <TopBar />
        <View style={{ padding: spacing.lg, gap: spacing.sm }}>
          <Skeleton height={24} width="60%" />
          <Skeleton height={140} borderRadius={16} />
          <Skeleton height={80} borderRadius={16} />
        </View>
      </Screen>
    );
  }

  const destination = findCountry(profile.destinationCountryCode);
  const progress = documentProgress(documents);
  const missingDocs = documents.filter((d) => d.status !== "complete").slice(0, 4);
  const daysLeft = appointment ? daysUntil(appointment.date) : null;

  const firstName = user?.name?.split(" ")[0] ?? "";

  return (
    <Screen>
      <TopBar />
      <ScrollView
        contentContainerStyle={{ padding: spacing.lg, paddingBottom: spacing.huge + spacing.xl, gap: spacing.lg }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={theme.colors.primaryContainer}
          />
        }
      >
        <View>
          <Text style={[theme.typography.headlineMd, { color: theme.colors.onSurface }]}>
            Merhaba, {firstName}
          </Text>
          <Text style={[theme.typography.bodyMd, { color: theme.colors.onSurfaceVariant, marginTop: 2 }]}>
            Sürecin planlandığı gibi ilerliyor.
          </Text>
        </View>

        <View>
          <Text
            style={[theme.typography.titleMd, { color: theme.colors.onSurface, marginBottom: spacing.sm }]}
          >
            Aktif Başvuru
          </Text>
          <Card>
            <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.sm }}>
              <Text style={{ fontSize: 32 }}>{destination?.flag ?? "🌍"}</Text>
              <View style={{ flex: 1 }}>
                <Text style={[theme.typography.titleMd, { color: theme.colors.onSurface }]}>
                  {destination?.name ?? "—"} {PURPOSE_LABELS[profile.purpose]} Vize
                </Text>
                <Text style={[theme.typography.bodySm, { color: theme.colors.onSurfaceVariant }]}>
                  Schengen Vizesi (C Tipi)
                </Text>
              </View>
            </View>

            <View style={{ flexDirection: "row", gap: spacing.sm, marginTop: spacing.md }}>
              <View
                style={{
                  flex: 1,
                  backgroundColor: theme.colors.surfaceContainerLow,
                  borderRadius: 12,
                  padding: spacing.sm,
                }}
              >
                <Text style={[theme.typography.bodySm, { color: theme.colors.onSurfaceVariant }]}>
                  Randevu Tarihi
                </Text>
                <Text style={[theme.typography.bodyLg, { color: theme.colors.onSurface, fontWeight: "700" }]}>
                  {appointment ? formatDate(appointment.date) : "Belirlenmedi"}
                </Text>
              </View>
              <View
                style={{
                  flex: 1,
                  backgroundColor: theme.colors.surfaceContainerLow,
                  borderRadius: 12,
                  padding: spacing.sm,
                }}
              >
                <Text style={[theme.typography.bodySm, { color: theme.colors.onSurfaceVariant }]}>
                  Durum
                </Text>
                <Text style={[theme.typography.bodyLg, { color: theme.colors.onSurface, fontWeight: "700" }]}>
                  {progress === 100 ? "Belgeler Hazır" : "Belge Toplama"}
                </Text>
              </View>
            </View>

            <View style={{ alignItems: "center", marginTop: spacing.md }}>
              <ProgressRing progress={progress} label="Tamamlandı" />
            </View>

            {appointment && daysLeft !== null ? (
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: spacing.xxs,
                  marginTop: spacing.sm,
                }}
              >
                <Ionicons name="time-outline" size={16} color={theme.colors.primaryContainer} />
                <Text style={[theme.typography.bodyMd, { color: theme.colors.primaryContainer, fontWeight: "600" }]}>
                  {daysLeft > 0
                    ? `Randevuya ${daysLeft} gün kaldı`
                    : daysLeft === 0
                    ? "Randevunuz bugün!"
                    : "Randevu tarihi geçti"}
                </Text>
              </View>
            ) : null}
          </Card>
        </View>

        <View>
          <Text
            style={[theme.typography.titleMd, { color: theme.colors.onSurface, marginBottom: spacing.sm }]}
          >
            Hızlı Erişim
          </Text>
          <View style={{ flexDirection: "row", gap: spacing.xs }}>
            <QuickAccessButton icon="document-text" label="Belgeler" onPress={() => router.push("/(tabs)/documents")} />
            <QuickAccessButton icon="calendar" label="Randevular" onPress={() => router.push("/(tabs)/appointments")} />
            <QuickAccessButton icon="reader" label="Formlar" onPress={() => router.push("/cover-letter")} />
            <QuickAccessButton icon="trending-up" label="Süreç" onPress={() => router.push("/timeline")} />
          </View>
        </View>

        <Card onPress={() => router.push("/risk-assessment")} variant="filled">
          <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.sm }}>
            <Ionicons name="analytics" size={22} color={theme.colors.primaryContainer} />
            <View style={{ flex: 1 }}>
              <Text style={[theme.typography.titleMd, { color: theme.colors.onSurface }]}>
                AI Ret Riski Değerlendirmesi
              </Text>
              <Text style={[theme.typography.bodySm, { color: theme.colors.onSurfaceVariant }]}>
                Profilinizi analiz edip zayıf noktaları listeler.
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={theme.colors.onSurfaceVariant} />
          </View>
        </Card>

        <View>
          <Text
            style={[theme.typography.titleMd, { color: theme.colors.onSurface, marginBottom: spacing.sm }]}
          >
            Sıradaki Adımlar
          </Text>
          {missingDocs.length === 0 ? (
            <Card>
              <EmptyState
                icon="checkmark-done-circle"
                title="Tüm evraklar tamam!"
                description="Şu an için bekleyen bir adım yok."
              />
            </Card>
          ) : (
            <View style={{ gap: spacing.xs }}>
              {missingDocs.map((doc) => (
                <Card key={doc.id} onPress={() => router.push(`/document/${doc.id}`)} padded>
                  <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.sm }}>
                    <Ionicons
                      name={doc.status === "expiring" ? "time" : "square-outline"}
                      size={22}
                      color={doc.status === "expiring" ? theme.colors.warning : theme.colors.onSurfaceVariant}
                    />
                    <View style={{ flex: 1 }}>
                      <Text style={[theme.typography.bodyLg, { color: theme.colors.onSurface, fontWeight: "600" }]}>
                        {doc.title}
                      </Text>
                      <Text
                        style={[theme.typography.bodySm, { color: theme.colors.onSurfaceVariant }]}
                        numberOfLines={1}
                      >
                        {doc.requirements[0]}
                      </Text>
                    </View>
                    <Ionicons name="chevron-forward" size={18} color={theme.colors.onSurfaceVariant} />
                  </View>
                </Card>
              ))}
            </View>
          )}
        </View>
      </ScrollView>
      <Fab icon="chatbubble-ellipses" onPress={() => router.push("/assistant")} bottomOffset={8} />
    </Screen>
  );
}

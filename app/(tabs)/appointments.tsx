import { useState } from "react";
import { ScrollView, Switch, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { Screen } from "@/components/ui/Screen";
import { TopBar } from "@/components/ui/TopBar";
import { AppointmentFormModal } from "@/components/feature/AppointmentFormModal";
import { CalendarMonth } from "@/components/feature/CalendarMonth";
import { useTheme } from "@/hooks/useTheme";
import { formatDate } from "@/lib/date";
import { spacing, radius } from "@/lib/theme";
import { findCountry } from "@/lib/countries";
import { cancelReminder, scheduleAppointmentReminder } from "@/lib/notifications";
import { useAppointmentStore } from "@/store/appointmentStore";
import { useDocumentStore } from "@/store/documentStore";
import { useOnboardingStore } from "@/store/onboardingStore";
import { useSettingsStore } from "@/store/settingsStore";
import { useToastStore } from "@/store/toastStore";
import type { Appointment } from "@/types";

const PREP_TIPS = [
  "Randevu saatinden en az 15 dakika önce merkezde olun.",
  "Tüm belgelerin orijinallerini yanınızda getirin.",
  "Biyometrik fotoğrafınızı hazır bulundurun.",
  "Randevu onay belgesinin çıktısını unutmayın.",
];

function suggestedSlotIso(): string {
  const d = new Date();
  d.setDate(d.getDate() + 25);
  d.setHours(12, 0, 0, 0);
  return d.toISOString();
}

export default function AppointmentsScreen() {
  const theme = useTheme();
  const profile = useOnboardingStore((s) => s.profile);
  const appointment = useAppointmentStore((s) => s.appointment);
  const setAppointment = useAppointmentStore((s) => s.setAppointment);
  const setReminderId = useAppointmentStore((s) => s.setReminderNotificationId);
  const documents = useDocumentStore((s) => s.documents);
  const newSlotAlerts = useSettingsStore((s) => s.notificationPreferences.newSlotAlerts);
  const setNotificationPreference = useSettingsStore((s) => s.setNotificationPreference);
  const showToast = useToastStore((s) => s.show);

  const today = new Date();
  const [viewYear, setViewYear] = useState(
    appointment ? new Date(appointment.date).getFullYear() : today.getFullYear()
  );
  const [viewMonth, setViewMonth] = useState(
    appointment ? new Date(appointment.date).getMonth() : today.getMonth()
  );
  const [selectedDate, setSelectedDate] = useState<string | null>(appointment?.date ?? null);
  const [formVisible, setFormVisible] = useState(false);

  const destination = profile ? findCountry(profile.destinationCountryCode) : undefined;
  const missingDocs = documents.filter((d) => d.status !== "complete");

  const openFormForDate = (dateIso: string) => {
    setSelectedDate(dateIso);
    setFormVisible(true);
  };

  const handleSelectDay = (dateIso: string) => {
    setSelectedDate(dateIso);
  };

  const handleSaveAppointment = async (values: {
    time: string;
    location: string;
    consulate: string;
    notifyNewSlots: boolean;
  }) => {
    if (!selectedDate) return;

    if (appointment?.reminderNotificationId) {
      await cancelReminder(appointment.reminderNotificationId);
    }

    const next: Appointment = {
      id: appointment?.id ?? `appointment-${Date.now()}`,
      date: selectedDate,
      time: values.time,
      location: values.location,
      consulate: values.consulate,
      notifyNewSlots: values.notifyNewSlots,
      reminderNotificationId: null,
    };
    setAppointment(next);
    setFormVisible(false);

    if (values.notifyNewSlots) {
      const reminderId = await scheduleAppointmentReminder(next);
      setReminderId(reminderId);
      showToast(
        reminderId ? "Randevu kaydedildi, hatırlatıcı ayarlandı." : "Randevu kaydedildi.",
        "success"
      );
    } else {
      showToast("Randevu kaydedildi.", "success");
    }
  };

  const handleToggleReminder = async (value: boolean) => {
    if (!appointment) return;
    if (!value && appointment.reminderNotificationId) {
      await cancelReminder(appointment.reminderNotificationId);
      setReminderId(null);
      setAppointment({ ...appointment, notifyNewSlots: false });
      showToast("Hatırlatıcı kapatıldı.", "info");
      return;
    }
    if (value) {
      const reminderId = await scheduleAppointmentReminder(appointment);
      setReminderId(reminderId);
      setAppointment({ ...appointment, notifyNewSlots: true });
      showToast(reminderId ? "Hatırlatıcı açıldı." : "Bildirim izni gerekiyor.", reminderId ? "success" : "error");
    }
  };

  return (
    <Screen>
      <TopBar />
      <ScrollView contentContainerStyle={{ padding: spacing.lg, gap: spacing.md, paddingBottom: spacing.xxxl }}>
        <View>
          <Text style={[theme.typography.headlineMd, { color: theme.colors.onSurface }]}>Randevu Takibi</Text>
          <Text style={[theme.typography.bodyMd, { color: theme.colors.onSurfaceVariant, marginTop: 2 }]}>
            Randevu tarihinizi görüntüleyin ve yeni boşluklar için bildirimleri yönetin.
          </Text>
        </View>

        {!appointment ? (
          <Card variant="filled">
            <View style={{ flexDirection: "row", gap: spacing.xs, alignItems: "flex-start" }}>
              <Ionicons name="calendar" size={22} color={theme.colors.primaryContainer} />
              <View style={{ flex: 1 }}>
                <Text style={[theme.typography.titleMd, { color: theme.colors.onSurface }]}>
                  Yeni Randevu Mevcut
                </Text>
                <Text style={[theme.typography.bodySm, { color: theme.colors.onSurfaceVariant, marginTop: 2 }]}>
                  {destination?.name ?? "Konsolosluk"} için {formatDate(suggestedSlotIso())} tarihinde yeni bir kontenjan açıldı.
                </Text>
                <View style={{ marginTop: spacing.sm, width: 140 }}>
                  <Button label="Hemen Al" size="md" onPress={() => openFormForDate(suggestedSlotIso())} />
                </View>
              </View>
            </View>
          </Card>
        ) : (
          <Card>
            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" }}>
              <View style={{ flex: 1 }}>
                <Text style={[theme.typography.titleMd, { color: theme.colors.onSurface }]}>
                  {appointment.consulate}
                </Text>
                <Text style={[theme.typography.bodySm, { color: theme.colors.onSurfaceVariant }]}>
                  {appointment.location}
                </Text>
                <Text style={[theme.typography.bodyLg, { color: theme.colors.primaryContainer, fontWeight: "700", marginTop: spacing.xs }]}>
                  {formatDate(appointment.date)} · {appointment.time}
                </Text>
              </View>
              <Button
                label="Düzenle"
                variant="secondary"
                fullWidth={false}
                onPress={() => {
                  setSelectedDate(appointment.date);
                  setFormVisible(true);
                }}
              />
            </View>
          </Card>
        )}

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            backgroundColor: theme.colors.surfaceContainerLow,
            borderRadius: radius.lg,
            padding: spacing.sm + 2,
          }}
        >
          <View style={{ flex: 1, marginRight: spacing.sm }}>
            <Text style={[theme.typography.bodyMd, { color: theme.colors.onSurface, fontWeight: "600" }]}>
              Yeni kontenjan bildirimleri
            </Text>
            <Text style={[theme.typography.bodySm, { color: theme.colors.onSurfaceVariant }]}>
              Açılan yeni randevu tarihlerinden anında haberdar olun.
            </Text>
          </View>
          <Switch
            value={newSlotAlerts}
            onValueChange={(v) => {
              setNotificationPreference("newSlotAlerts", v);
              showToast(v ? "Yeni kontenjan bildirimleri açıldı." : "Yeni kontenjan bildirimleri kapatıldı.", "info");
            }}
            trackColor={{ false: theme.colors.outlineVariant, true: theme.colors.primaryContainer }}
            thumbColor={theme.colors.surfaceContainerLowest}
          />
        </View>

        {appointment ? (
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              backgroundColor: theme.colors.surfaceContainerLow,
              borderRadius: radius.lg,
              padding: spacing.sm + 2,
            }}
          >
            <View style={{ flex: 1, marginRight: spacing.sm }}>
              <Text style={[theme.typography.bodyMd, { color: theme.colors.onSurface, fontWeight: "600" }]}>
                Randevu Hatırlatıcısı
              </Text>
              <Text style={[theme.typography.bodySm, { color: theme.colors.onSurfaceVariant }]}>
                Randevudan 1 gün önce bildirim gönderilsin.
              </Text>
            </View>
            <Switch
              value={appointment.notifyNewSlots}
              onValueChange={handleToggleReminder}
              trackColor={{ false: theme.colors.outlineVariant, true: theme.colors.primaryContainer }}
              thumbColor={theme.colors.surfaceContainerLowest}
            />
          </View>
        ) : null}

        <Card>
          <CalendarMonth
            year={viewYear}
            month={viewMonth}
            markedDateIso={appointment?.date}
            selectedDateIso={selectedDate ?? undefined}
            onSelectDate={handleSelectDay}
            onChangeMonth={(y, m) => {
              setViewYear(y);
              setViewMonth(m);
            }}
          />
          <View style={{ flexDirection: "row", gap: spacing.sm, marginTop: spacing.sm, alignItems: "center" }}>
            <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: theme.colors.primaryContainer }} />
            <Text style={[theme.typography.bodySm, { color: theme.colors.onSurfaceVariant }]}>Randevu</Text>
          </View>
          {selectedDate ? (
            <View style={{ marginTop: spacing.sm }}>
              <Button
                label={appointment ? "Bu Tarih İçin Düzenle" : "Bu Tarihe Randevu Ekle"}
                variant="secondary"
                onPress={() => setFormVisible(true)}
              />
            </View>
          ) : null}
        </Card>

        <View>
          <Text style={[theme.typography.titleMd, { color: theme.colors.onSurface, marginBottom: spacing.sm }]}>
            Randevu Öncesi Hazırlık
          </Text>
          <Card>
            <View style={{ gap: spacing.xs }}>
              {PREP_TIPS.map((tip, i) => (
                <View key={i} style={{ flexDirection: "row", gap: spacing.xs, alignItems: "flex-start" }}>
                  <Ionicons name="checkmark-circle-outline" size={18} color={theme.colors.primaryContainer} />
                  <Text style={[theme.typography.bodyMd, { color: theme.colors.onSurface, flex: 1 }]}>{tip}</Text>
                </View>
              ))}
            </View>
          </Card>
          {missingDocs.length > 0 ? (
            <View style={{ marginTop: spacing.sm }}>
              <Text style={[theme.typography.bodySm, { color: theme.colors.onSurfaceVariant, marginBottom: spacing.xs }]}>
                Eksik belgeleriniz var:
              </Text>
              {missingDocs.slice(0, 3).map((doc) => (
                <Card key={doc.id} onPress={() => router.push(`/document/${doc.id}`)} style={{ marginBottom: spacing.xs }}>
                  <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.xs }}>
                    <Ionicons name="alert-circle-outline" size={18} color={theme.colors.error} />
                    <Text style={[theme.typography.bodyMd, { color: theme.colors.onSurface, flex: 1 }]}>{doc.title}</Text>
                    <Ionicons name="chevron-forward" size={16} color={theme.colors.onSurfaceVariant} />
                  </View>
                </Card>
              ))}
            </View>
          ) : null}
        </View>

        {!appointment && !destination ? (
          <EmptyState
            icon="calendar-outline"
            title="Randevu bilgisi yok"
            description="Bir randevu eklemek için takvimden bir tarih seçin."
          />
        ) : null}
      </ScrollView>

      <AppointmentFormModal
        visible={formVisible}
        dateIso={selectedDate}
        initial={appointment}
        defaultLocation={appointment?.location}
        onClose={() => setFormVisible(false)}
        onSave={handleSaveAppointment}
      />
    </Screen>
  );
}

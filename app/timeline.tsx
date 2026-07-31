import { useState } from "react";
import { ScrollView, Text, View } from "react-native";

import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Screen } from "@/components/ui/Screen";
import { TopBar } from "@/components/ui/TopBar";
import { DatePickerModal } from "@/components/feature/DatePickerModal";
import { TimelineStepItem } from "@/components/feature/TimelineStepItem";
import { useTheme } from "@/hooks/useTheme";
import { findCountry } from "@/lib/countries";
import { spacing } from "@/lib/theme";
import { PURPOSE_LABELS } from "@/lib/visa-rules";
import { useAppointmentStore } from "@/store/appointmentStore";
import { useDocumentStore } from "@/store/documentStore";
import { useOnboardingStore } from "@/store/onboardingStore";
import { computeTimelineSteps, useTimelineStore } from "@/store/timelineStore";
import { useToastStore } from "@/store/toastStore";
import type { TimelineStepKey } from "@/types";

export default function TimelineScreen() {
  const theme = useTheme();
  const profile = useOnboardingStore((s) => s.profile);
  const startedAt = useOnboardingStore((s) => s.startedAt);
  const documents = useDocumentStore((s) => s.documents);
  const appointment = useAppointmentStore((s) => s.appointment);
  const manualDates = useTimelineStore((s) => s.manualDates);
  const setManualDate = useTimelineStore((s) => s.setManualDate);
  const showToast = useToastStore((s) => s.show);

  const [editingKey, setEditingKey] = useState<TimelineStepKey | null>(null);

  const steps = computeTimelineSteps(startedAt, documents, appointment, manualDates);
  const activeStep = steps.find((s) => s.status === "active") ?? steps[steps.length - 1];
  const destination = profile ? findCountry(profile.destinationCountryCode) : undefined;

  return (
    <Screen>
      <TopBar variant="detail" title="Başvuru Süreci" />
      <ScrollView contentContainerStyle={{ padding: spacing.lg, gap: spacing.md, paddingBottom: spacing.xxxl }}>
        <View>
          <Text style={[theme.typography.headlineMd, { color: theme.colors.onSurface, textAlign: "center" }]}>
            Başvuru Süreci
          </Text>
          {destination && profile ? (
            <Text style={[theme.typography.bodyMd, { color: theme.colors.onSurfaceVariant, textAlign: "center", marginTop: 2 }]}>
              {destination.name} {PURPOSE_LABELS[profile.purpose]} Vize Başvurusu
            </Text>
          ) : null}
        </View>

        <Card>
          <Text style={[theme.typography.labelMd, { color: theme.colors.onSurfaceVariant }]}>MEVCUT DURUM</Text>
          <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: spacing.xxs }}>
            <Text style={[theme.typography.titleMd, { color: theme.colors.onSurface, flex: 1 }]}>
              {activeStep.title}
            </Text>
            <Badge label={activeStep.status === "completed" ? "Tamamlandı" : "İşlemde"} tone={activeStep.status === "completed" ? "success" : "primary"} />
          </View>
          <Text style={[theme.typography.bodyMd, { color: theme.colors.onSurfaceVariant, marginTop: spacing.xxs }]}>
            {activeStep.description}
          </Text>
        </Card>

        <Card>
          {steps.map((step, idx) => (
            <TimelineStepItem
              key={step.key}
              step={step}
              isLast={idx === steps.length - 1}
              onEditDate={() => setEditingKey(step.key)}
            />
          ))}
        </Card>
      </ScrollView>

      <DatePickerModal
        visible={editingKey !== null}
        title="Adım Tarihini Düzenle"
        initialDateIso={editingKey ? manualDates[editingKey] ?? steps.find((s) => s.key === editingKey)?.date : undefined}
        onConfirm={(dateIso) => {
          if (editingKey) {
            setManualDate(editingKey, dateIso);
            showToast("Tarih güncellendi.", "success");
          }
          setEditingKey(null);
        }}
        onClose={() => setEditingKey(null)}
      />
    </Screen>
  );
}

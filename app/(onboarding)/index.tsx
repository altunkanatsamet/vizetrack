import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { Button } from "@/components/ui/Button";
import { ConfirmModal } from "@/components/ui/Modal";
import { Screen } from "@/components/ui/Screen";
import { CountrySelectField } from "@/components/feature/CountrySelectField";
import { SelectableCard } from "@/components/feature/SelectableCard";
import { SelectableRow } from "@/components/feature/SelectableRow";
import { StepProgressBar } from "@/components/feature/StepProgressBar";
import { useTheme } from "@/hooks/useTheme";
import { spacing } from "@/lib/theme";
import { EMPLOYMENT_LABELS, PURPOSE_LABELS } from "@/lib/visa-rules";
import { useAuthStore } from "@/store/authStore";
import { useDocumentStore } from "@/store/documentStore";
import { useAppointmentStore } from "@/store/appointmentStore";
import { useTimelineStore } from "@/store/timelineStore";
import { TOTAL_ONBOARDING_STEPS, useOnboardingStore } from "@/store/onboardingStore";
import { useToastStore } from "@/store/toastStore";
import type { EmploymentStatus, TravelPurpose } from "@/types";

const STEP_LABELS = ["TEMEL BİLGİLER", "HEDEF ÜLKE", "SEYAHAT AMACI"];

const PURPOSE_OPTIONS: { value: TravelPurpose; icon: keyof typeof Ionicons.glyphMap }[] = [
  { value: "tourist", icon: "airplane" },
  { value: "business", icon: "briefcase" },
  { value: "student", icon: "school" },
  { value: "family", icon: "people" },
];

const EMPLOYMENT_OPTIONS: { value: EmploymentStatus; icon: keyof typeof Ionicons.glyphMap }[] = [
  { value: "employed", icon: "briefcase-outline" },
  { value: "self-employed", icon: "storefront-outline" },
  { value: "student", icon: "school-outline" },
  { value: "retired", icon: "time-outline" },
  { value: "unemployed", icon: "person-outline" },
];

export default function OnboardingScreen() {
  const theme = useTheme();
  const logout = useAuthStore((s) => s.logout);
  const showToast = useToastStore((s) => s.show);
  const initializeDocuments = useDocumentStore((s) => s.initializeFromProfile);
  const clearAppointment = useAppointmentStore((s) => s.clearAppointment);
  const resetTimeline = useTimelineStore((s) => s.reset);

  const step = useOnboardingStore((s) => s.step);
  const draft = useOnboardingStore((s) => s.draft);
  const setPassportCountry = useOnboardingStore((s) => s.setPassportCountry);
  const setDestinationCountry = useOnboardingStore((s) => s.setDestinationCountry);
  const setPurpose = useOnboardingStore((s) => s.setPurpose);
  const setEmploymentStatus = useOnboardingStore((s) => s.setEmploymentStatus);
  const nextStep = useOnboardingStore((s) => s.nextStep);
  const prevStep = useOnboardingStore((s) => s.prevStep);
  const isStepValid = useOnboardingStore((s) => s.isStepValid);
  const completeOnboarding = useOnboardingStore((s) => s.completeOnboarding);

  const [cancelVisible, setCancelVisible] = useState(false);
  const [attemptedNext, setAttemptedNext] = useState(false);

  const valid = isStepValid(step);
  const isLastStep = step === TOTAL_ONBOARDING_STEPS - 1;

  const handleContinue = () => {
    setAttemptedNext(true);
    if (!valid) return;

    if (!isLastStep) {
      nextStep();
      setAttemptedNext(false);
      return;
    }

    const profile = completeOnboarding();
    if (!profile) return;
    initializeDocuments(profile);
    clearAppointment();
    resetTimeline();
    showToast("Evrak listeniz oluşturuldu!", "success");
  };

  return (
    <Screen>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: step === 0 ? "flex-end" : "space-between",
          paddingHorizontal: spacing.lg,
          paddingTop: spacing.xl,
        }}
      >
        {step > 0 ? (
          <Pressable onPress={prevStep} hitSlop={10}>
            <Ionicons name="arrow-back" size={22} color={theme.colors.onSurface} />
          </Pressable>
        ) : null}
        <Text style={[theme.typography.headlineMdMobile, { color: theme.colors.primaryContainer }]}>
          VisaTrack
        </Text>
        <Pressable onPress={() => setCancelVisible(true)} hitSlop={10}>
          <Ionicons name="close" size={24} color={theme.colors.onSurface} />
        </Pressable>
      </View>

      <StepProgressBar step={step} totalSteps={TOTAL_ONBOARDING_STEPS} label={STEP_LABELS[step]} />

      <ScrollView
        contentContainerStyle={{ paddingHorizontal: spacing.lg, paddingTop: spacing.lg, paddingBottom: spacing.xl, gap: spacing.md }}
        keyboardShouldPersistTaps="handled"
      >
        {step === 0 ? (
          <>
            <Text style={[theme.typography.headlineMd, { color: theme.colors.onSurface }]}>
              Seyahat detaylarınızı belirleyelim.
            </Text>
            <CountrySelectField
              label="Pasaport Ülkeniz?"
              value={draft.passportCountryCode}
              onChange={setPassportCountry}
              placeholder="Pasaport ülkenizi seçin"
            />
            {attemptedNext && !valid ? (
              <Text style={[theme.typography.bodySm, { color: theme.colors.error }]}>
                Devam etmek için pasaport ülkenizi seçin.
              </Text>
            ) : null}
          </>
        ) : null}

        {step === 1 ? (
          <>
            <Text style={[theme.typography.headlineMd, { color: theme.colors.onSurface }]}>
              Nereye seyahat ediyorsunuz?
            </Text>
            <CountrySelectField
              label="Gidilecek Ülke?"
              value={draft.destinationCountryCode}
              onChange={setDestinationCountry}
              placeholder="Ülke ara…"
            />
            {attemptedNext && !valid ? (
              <Text style={[theme.typography.bodySm, { color: theme.colors.error }]}>
                Devam etmek için hedef ülkenizi seçin.
              </Text>
            ) : null}
          </>
        ) : null}

        {step === 2 ? (
          <>
            <Text style={[theme.typography.headlineMd, { color: theme.colors.onSurface }]}>
              Seyahat amacınız ve durumunuz.
            </Text>
            <Text style={[theme.typography.bodyMd, { color: theme.colors.onSurface, fontWeight: "600" }]}>
              Seyahat Amacı?
            </Text>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing.sm }}>
              {PURPOSE_OPTIONS.map((opt) => (
                <View key={opt.value} style={{ width: "47%" }}>
                  <SelectableCard
                    icon={opt.icon}
                    label={PURPOSE_LABELS[opt.value]}
                    selected={draft.purpose === opt.value}
                    onPress={() => setPurpose(opt.value)}
                  />
                </View>
              ))}
            </View>

            <Text
              style={[
                theme.typography.bodyMd,
                { color: theme.colors.onSurface, fontWeight: "600", marginTop: spacing.sm },
              ]}
            >
              İstihdam Durumu?
            </Text>
            <View style={{ gap: spacing.xs }}>
              {EMPLOYMENT_OPTIONS.map((opt) => (
                <SelectableRow
                  key={opt.value}
                  icon={opt.icon}
                  label={EMPLOYMENT_LABELS[opt.value]}
                  selected={draft.employmentStatus === opt.value}
                  onPress={() => setEmploymentStatus(opt.value)}
                />
              ))}
            </View>

            {attemptedNext && !valid ? (
              <Text style={[theme.typography.bodySm, { color: theme.colors.error }]}>
                Devam etmek için seyahat amacı ve istihdam durumu seçin.
              </Text>
            ) : null}
          </>
        ) : null}
      </ScrollView>

      <View style={{ paddingHorizontal: spacing.lg, paddingBottom: spacing.lg }}>
        <Button
          label={isLastStep ? "Başvuruyu Oluştur" : "Devam Et"}
          onPress={handleContinue}
          trailingIcon={<Ionicons name="arrow-forward" size={18} color={theme.colors.onPrimary} />}
        />
      </View>

      <ConfirmModal
        visible={cancelVisible}
        title="Kaydı iptal et"
        description="Onboarding sürecini iptal edip çıkış yapmak istediğinize emin misiniz?"
        confirmLabel="Çıkış Yap"
        destructive
        onConfirm={() => {
          setCancelVisible(false);
          logout();
        }}
        onCancel={() => setCancelVisible(false)}
      />
    </Screen>
  );
}

import { useAuthStore } from "@/store/authStore";
import { useOnboardingStore, seedDemoOnboarding } from "@/store/onboardingStore";
import { useDocumentStore, seedDemoDocuments } from "@/store/documentStore";
import { useAppointmentStore, seedDemoAppointment } from "@/store/appointmentStore";
import { useCommunityStore } from "@/store/communityStore";
import { useTimelineStore } from "@/store/timelineStore";
import { useChatStore } from "@/store/chatStore";
import { useSettingsStore } from "@/store/settingsStore";
import { DEMO_PROFILE } from "@/lib/seed";

/**
 * First-run demo seeding: only fills the singleton application state (profile,
 * documents, appointment) when nobody has customized it yet, so a fresh install
 * showcases every screen. A real registration resets this via resetApplicationData().
 */
export function ensureDemoDataSeeded(): void {
  const { accounts } = useAuthStore.getState();
  const onboarding = useOnboardingStore.getState();
  const documents = useDocumentStore.getState();
  const appointment = useAppointmentStore.getState();

  const isFreshInstall = accounts.length === 1 && !onboarding.completed && documents.documents.length === 0;

  if (isFreshInstall) {
    seedDemoOnboarding(DEMO_PROFILE);
    seedDemoDocuments();
    if (!appointment.appointment) seedDemoAppointment();
  }

  useCommunityStore.getState().seedIfEmpty();
}

export function resetApplicationData(): void {
  useOnboardingStore.getState().resetOnboarding();
  useDocumentStore.getState().reset();
  useAppointmentStore.getState().clearAppointment();
  useTimelineStore.getState().reset();
}

/** "Tüm veriyi sıfırla": wipes every local store back to a fresh-install state. */
export function factoryReset(): void {
  resetApplicationData();
  useChatStore.getState().clear();
  useCommunityStore.setState({ entries: [], hasSeeded: false });
  useSettingsStore.getState().resetSettings();
  useAuthStore.getState().factoryReset();
  ensureDemoDataSeeded();
}

import { create } from "zustand";
import { persist } from "zustand/middleware";

import { asyncStorage } from "@/lib/storage";
import { buildDemoStartedAt } from "@/lib/seed";
import type { ApplicationProfile, EmploymentStatus, TravelPurpose } from "@/types";

interface OnboardingState {
  draft: Partial<ApplicationProfile>;
  profile: ApplicationProfile | null;
  completed: boolean;
  startedAt: string | null;
  step: number;
  setPassportCountry: (code: string) => void;
  setDestinationCountry: (code: string) => void;
  setPurpose: (purpose: TravelPurpose) => void;
  setEmploymentStatus: (status: EmploymentStatus) => void;
  goToStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  isStepValid: (step: number) => boolean;
  completeOnboarding: () => ApplicationProfile | null;
  resetOnboarding: () => void;
}

export const TOTAL_ONBOARDING_STEPS = 3;

export const useOnboardingStore = create<OnboardingState>()(
  persist(
    (set, get) => ({
      draft: {},
      profile: null,
      completed: false,
      startedAt: null,
      step: 0,

      setPassportCountry: (code) =>
        set((state) => ({ draft: { ...state.draft, passportCountryCode: code } })),
      setDestinationCountry: (code) =>
        set((state) => ({ draft: { ...state.draft, destinationCountryCode: code } })),
      setPurpose: (purpose) => set((state) => ({ draft: { ...state.draft, purpose } })),
      setEmploymentStatus: (status) =>
        set((state) => ({ draft: { ...state.draft, employmentStatus: status } })),

      goToStep: (step) => set({ step: Math.max(0, Math.min(TOTAL_ONBOARDING_STEPS - 1, step)) }),
      nextStep: () => set((state) => ({ step: Math.min(TOTAL_ONBOARDING_STEPS - 1, state.step + 1) })),
      prevStep: () => set((state) => ({ step: Math.max(0, state.step - 1) })),

      isStepValid: (step) => {
        const { draft } = get();
        if (step === 0) return Boolean(draft.passportCountryCode);
        if (step === 1) return Boolean(draft.destinationCountryCode);
        if (step === 2) return Boolean(draft.purpose && draft.employmentStatus);
        return false;
      },

      completeOnboarding: () => {
        const { draft } = get();
        if (
          !draft.passportCountryCode ||
          !draft.destinationCountryCode ||
          !draft.purpose ||
          !draft.employmentStatus
        ) {
          return null;
        }
        const profile: ApplicationProfile = {
          passportCountryCode: draft.passportCountryCode,
          destinationCountryCode: draft.destinationCountryCode,
          purpose: draft.purpose,
          employmentStatus: draft.employmentStatus,
        };
        set({ profile, completed: true, startedAt: new Date().toISOString() });
        return profile;
      },

      resetOnboarding: () =>
        set({ draft: {}, profile: null, completed: false, startedAt: null, step: 0 }),
    }),
    {
      name: "visatrack/onboarding",
      storage: asyncStorage,
    }
  )
);

export function seedDemoOnboarding(profile: ApplicationProfile): void {
  useOnboardingStore.setState({
    draft: profile,
    profile,
    completed: true,
    startedAt: buildDemoStartedAt(),
    step: TOTAL_ONBOARDING_STEPS - 1,
  });
}

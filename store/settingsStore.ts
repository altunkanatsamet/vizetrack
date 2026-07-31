import { create } from "zustand";
import { persist } from "zustand/middleware";

import { asyncStorage } from "@/lib/storage";
import type { Language, NotificationPreferences } from "@/types";

export type ColorSchemePreference = "system" | "light" | "dark";

interface SettingsState {
  colorScheme: ColorSchemePreference;
  language: Language;
  notificationPreferences: NotificationPreferences;
  setColorScheme: (scheme: ColorSchemePreference) => void;
  setLanguage: (language: Language) => void;
  setNotificationPreference: (key: keyof NotificationPreferences, value: boolean) => void;
  resetSettings: () => void;
}

const defaultNotificationPreferences: NotificationPreferences = {
  appointmentReminders: true,
  documentExpiry: true,
  newSlotAlerts: true,
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      colorScheme: "system",
      language: "tr",
      notificationPreferences: defaultNotificationPreferences,

      setColorScheme: (colorScheme) => set({ colorScheme }),
      setLanguage: (language) => set({ language }),
      setNotificationPreference: (key, value) =>
        set((state) => ({
          notificationPreferences: { ...state.notificationPreferences, [key]: value },
        })),

      resetSettings: () =>
        set({
          colorScheme: "system",
          language: "tr",
          notificationPreferences: defaultNotificationPreferences,
        }),
    }),
    {
      name: "visatrack/settings",
      storage: asyncStorage,
    }
  )
);

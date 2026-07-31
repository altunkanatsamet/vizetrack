import { create } from "zustand";
import { persist } from "zustand/middleware";

import { asyncStorage } from "@/lib/storage";
import { buildDemoAppointment } from "@/lib/seed";
import type { Appointment } from "@/types";

interface AppointmentState {
  appointment: Appointment | null;
  setAppointment: (appointment: Appointment) => void;
  updateAppointment: (patch: Partial<Appointment>) => void;
  setReminderNotificationId: (id: string | null) => void;
  clearAppointment: () => void;
}

export const useAppointmentStore = create<AppointmentState>()(
  persist(
    (set) => ({
      appointment: null,

      setAppointment: (appointment) => set({ appointment }),

      updateAppointment: (patch) =>
        set((state) => ({
          appointment: state.appointment ? { ...state.appointment, ...patch } : state.appointment,
        })),

      setReminderNotificationId: (id) =>
        set((state) => ({
          appointment: state.appointment
            ? { ...state.appointment, reminderNotificationId: id }
            : state.appointment,
        })),

      clearAppointment: () => set({ appointment: null }),
    }),
    {
      name: "visatrack/appointment",
      storage: asyncStorage,
    }
  )
);

export function seedDemoAppointment(): void {
  useAppointmentStore.setState({ appointment: buildDemoAppointment() });
}

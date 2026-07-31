import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

import type { Appointment } from "@/types";

export function configureNotificationHandler(): void {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });

  if (Platform.OS === "android") {
    Notifications.setNotificationChannelAsync("default", {
      name: "VisaTrack Bildirimleri",
      importance: Notifications.AndroidImportance.DEFAULT,
    }).catch(() => {});
  }
}

export async function requestNotificationPermission(): Promise<boolean> {
  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return true;
  const requested = await Notifications.requestPermissionsAsync();
  return requested.granted;
}

export async function scheduleAppointmentReminder(
  appointment: Appointment
): Promise<string | null> {
  const granted = await requestNotificationPermission();
  if (!granted) return null;

  const [hours, minutes] = appointment.time.split(":").map(Number);
  const appointmentDate = new Date(appointment.date);
  appointmentDate.setHours(hours || 9, minutes || 0, 0, 0);

  const reminderDate = new Date(appointmentDate);
  reminderDate.setDate(reminderDate.getDate() - 1);

  if (reminderDate.getTime() <= Date.now()) {
    return null;
  }

  const id = await Notifications.scheduleNotificationAsync({
    content: {
      title: "Randevunuz yaklaşıyor",
      body: `${appointment.consulate} - ${appointment.location} randevunuz yarın saat ${appointment.time}.`,
      sound: true,
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DATE,
      date: reminderDate,
    },
  });

  return id;
}

export async function cancelReminder(id: string | null | undefined): Promise<void> {
  if (!id) return;
  await Notifications.cancelScheduledNotificationAsync(id).catch(() => {});
}

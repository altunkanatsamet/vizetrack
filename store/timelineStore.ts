import { create } from "zustand";
import { persist } from "zustand/middleware";

import { asyncStorage } from "@/lib/storage";
import { documentProgress } from "@/store/documentStore";
import type { Appointment, DocumentItem, TimelineStep, TimelineStepKey } from "@/types";

interface TimelineState {
  manualDates: Partial<Record<TimelineStepKey, string>>;
  setManualDate: (key: TimelineStepKey, date: string) => void;
  clearManualDate: (key: TimelineStepKey) => void;
  reset: () => void;
}

export const useTimelineStore = create<TimelineState>()(
  persist(
    (set) => ({
      manualDates: {},
      setManualDate: (key, date) =>
        set((state) => ({ manualDates: { ...state.manualDates, [key]: date } })),
      clearManualDate: (key) =>
        set((state) => {
          const next = { ...state.manualDates };
          delete next[key];
          return { manualDates: next };
        }),
      reset: () => set({ manualDates: {} }),
    }),
    {
      name: "visatrack/timeline",
      storage: asyncStorage,
    }
  )
);

const STEP_META: Record<TimelineStepKey, { title: string; description: string }> = {
  application_started: {
    title: "Başvuru Başlatıldı",
    description: "Online başvuru formu başarıyla oluşturuldu ve sisteme kaydedildi.",
  },
  documents_ready: {
    title: "Evraklar Hazır",
    description: "Gerekli tüm belgeler yüklendi ve tamamlandı.",
  },
  appointment_booked: {
    title: "Randevu Alındı",
    description: "Vize başvuru merkezi için randevu tarihi kesinleştirildi.",
  },
  biometrics: {
    title: "Biyometrik Veri",
    description: "Parmak izi ve fotoğraf randevu merkezinde alınacak.",
  },
  decision: {
    title: "Karar",
    description: "Konsolosluk başvurunuz hakkında nihai kararı verecek.",
  },
};

export function computeTimelineSteps(
  startedAt: string | null,
  documents: DocumentItem[],
  appointment: Appointment | null,
  manualDates: Partial<Record<TimelineStepKey, string>>
): TimelineStep[] {
  const progress = documentProgress(documents);
  const documentsReady = documents.length > 0 && progress === 100;
  const appointmentBooked = Boolean(appointment);
  const appointmentPast = appointment ? new Date(appointment.date) < new Date() : false;

  const autoStatus: Record<TimelineStepKey, "completed" | "active" | "upcoming"> = {
    application_started: startedAt ? "completed" : "upcoming",
    documents_ready: !startedAt ? "upcoming" : documentsReady ? "completed" : "active",
    appointment_booked: !documentsReady ? "upcoming" : appointmentBooked ? "completed" : "active",
    biometrics: !appointmentBooked ? "upcoming" : appointmentPast ? "completed" : "active",
    decision: !appointmentPast ? "upcoming" : "active",
  };

  const autoDate: Record<TimelineStepKey, string | undefined> = {
    application_started: startedAt ?? undefined,
    documents_ready: documentsReady ? new Date().toISOString() : undefined,
    appointment_booked: appointmentBooked ? new Date().toISOString() : undefined,
    biometrics: appointment?.date,
    decision: undefined,
  };

  const order: TimelineStepKey[] = [
    "application_started",
    "documents_ready",
    "appointment_booked",
    "biometrics",
    "decision",
  ];

  return order.map((key) => {
    const manualDate = manualDates[key];
    const status: TimelineStep["status"] = manualDate ? "completed" : autoStatus[key];
    return {
      key,
      title: STEP_META[key].title,
      description: STEP_META[key].description,
      status,
      date: manualDate ?? autoDate[key],
      manualDate,
    };
  });
}

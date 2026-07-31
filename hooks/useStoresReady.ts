import { useEffect, useState } from "react";

import { useAuthStore } from "@/store/authStore";
import { useOnboardingStore } from "@/store/onboardingStore";
import { useDocumentStore } from "@/store/documentStore";
import { useAppointmentStore } from "@/store/appointmentStore";
import { useCommunityStore } from "@/store/communityStore";
import { useChatStore } from "@/store/chatStore";
import { useSettingsStore } from "@/store/settingsStore";
import { useTimelineStore } from "@/store/timelineStore";

const persistedStores = [
  useAuthStore,
  useOnboardingStore,
  useDocumentStore,
  useAppointmentStore,
  useCommunityStore,
  useChatStore,
  useSettingsStore,
  useTimelineStore,
];

function allHydrated(): boolean {
  return persistedStores.every((s) => s.persist.hasHydrated());
}

export function useStoresReady(): boolean {
  const [ready, setReady] = useState(allHydrated);

  useEffect(() => {
    if (ready) return;
    if (allHydrated()) {
      setReady(true);
      return;
    }
    const unsubscribes = persistedStores.map((s) =>
      s.persist.onFinishHydration(() => {
        if (allHydrated()) setReady(true);
      })
    );
    return () => unsubscribes.forEach((u) => u());
  }, [ready]);

  return ready;
}

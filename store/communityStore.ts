import { create } from "zustand";
import { persist } from "zustand/middleware";

import { asyncStorage } from "@/lib/storage";
import { generateId } from "@/lib/id";
import { buildDemoCommunityEntries } from "@/lib/seed";
import type { CommunityEntry } from "@/types";

interface CommunityState {
  entries: CommunityEntry[];
  hasSeeded: boolean;
  seedIfEmpty: () => void;
  addEntry: (entry: Omit<CommunityEntry, "id" | "isUserSubmitted">) => void;
}

export const useCommunityStore = create<CommunityState>()(
  persist(
    (set, get) => ({
      entries: [],
      hasSeeded: false,

      seedIfEmpty: () => {
        if (get().hasSeeded) return;
        set({ entries: buildDemoCommunityEntries(), hasSeeded: true });
      },

      addEntry: (entry) =>
        set((state) => ({
          entries: [
            { ...entry, id: generateId(), isUserSubmitted: true },
            ...state.entries,
          ],
        })),
    }),
    {
      name: "visatrack/community",
      storage: asyncStorage,
    }
  )
);

export interface CommunityStats {
  averageProcessingDays: number;
  approvalRate: number;
  total: number;
}

export function computeCommunityStats(entries: CommunityEntry[]): CommunityStats {
  if (entries.length === 0) return { averageProcessingDays: 0, approvalRate: 0, total: 0 };
  const totalDays = entries.reduce((sum, e) => sum + e.processingDays, 0);
  const approved = entries.filter((e) => e.result === "approved").length;
  return {
    averageProcessingDays: Math.round(totalDays / entries.length),
    approvalRate: Math.round((approved / entries.length) * 100),
    total: entries.length,
  };
}

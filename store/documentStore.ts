import { create } from "zustand";
import { persist } from "zustand/middleware";

import { asyncStorage } from "@/lib/storage";
import { buildDemoDocuments } from "@/lib/seed";
import { generateDocumentChecklist } from "@/lib/visa-rules";
import type {
  ApplicationProfile,
  DocumentAiAnalysis,
  DocumentItem,
  DocumentStatus,
  UploadedFile,
} from "@/types";

interface DocumentState {
  documents: DocumentItem[];
  initializeFromProfile: (profile: ApplicationProfile) => void;
  attachFile: (id: string, file: UploadedFile) => void;
  removeFile: (id: string) => void;
  setNote: (id: string, note: string) => void;
  setStatus: (id: string, status: DocumentStatus) => void;
  setDocumentDate: (id: string, date: string) => void;
  setAnalysis: (id: string, analysis: DocumentAiAnalysis) => void;
  reset: () => void;
}

export const useDocumentStore = create<DocumentState>()(
  persist(
    (set) => ({
      documents: [],

      initializeFromProfile: (profile) =>
        set({ documents: generateDocumentChecklist(profile) }),

      attachFile: (id, file) =>
        set((state) => ({
          documents: state.documents.map((d) =>
            d.id === id
              ? {
                  ...d,
                  file,
                  status: "complete",
                  documentDate: file.uploadedAt,
                  aiAnalysis: undefined,
                }
              : d
          ),
        })),

      removeFile: (id) =>
        set((state) => ({
          documents: state.documents.map((d) =>
            d.id === id
              ? { ...d, file: undefined, status: "missing", documentDate: undefined, aiAnalysis: undefined }
              : d
          ),
        })),

      setNote: (id, note) =>
        set((state) => ({
          documents: state.documents.map((d) => (d.id === id ? { ...d, note } : d)),
        })),

      setStatus: (id, status) =>
        set((state) => ({
          documents: state.documents.map((d) => (d.id === id ? { ...d, status } : d)),
        })),

      setDocumentDate: (id, date) =>
        set((state) => ({
          documents: state.documents.map((d) => (d.id === id ? { ...d, documentDate: date } : d)),
        })),

      setAnalysis: (id, analysis) =>
        set((state) => ({
          documents: state.documents.map((d) => (d.id === id ? { ...d, aiAnalysis: analysis } : d)),
        })),

      reset: () => set({ documents: [] }),
    }),
    {
      name: "visatrack/documents",
      storage: asyncStorage,
    }
  )
);

export function seedDemoDocuments(): void {
  useDocumentStore.setState({ documents: buildDemoDocuments() });
}

export function documentProgress(documents: DocumentItem[]): number {
  if (documents.length === 0) return 0;
  const complete = documents.filter((d) => d.status === "complete").length;
  return Math.round((complete / documents.length) * 100);
}

export function markExpiringDocuments(documents: DocumentItem[]): DocumentItem[] {
  const THREE_MONTHS_MS = 1000 * 60 * 60 * 24 * 90;
  return documents.map((d) => {
    if (d.status !== "complete" || !d.documentDate) return d;
    const age = Date.now() - new Date(d.documentDate).getTime();
    if (age > THREE_MONTHS_MS) {
      return { ...d, status: "expiring" as DocumentStatus };
    }
    return d;
  });
}

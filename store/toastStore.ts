import { create } from "zustand";

import { generateId } from "@/lib/id";

export type ToastVariant = "success" | "error" | "info";

export interface ToastItem {
  id: string;
  message: string;
  variant: ToastVariant;
}

interface ToastState {
  toast: ToastItem | null;
  show: (message: string, variant?: ToastVariant) => void;
  hide: () => void;
}

export const useToastStore = create<ToastState>()((set) => ({
  toast: null,
  show: (message, variant = "info") => set({ toast: { id: generateId(), message, variant } }),
  hide: () => set({ toast: null }),
}));

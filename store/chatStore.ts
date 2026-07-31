import { create } from "zustand";
import { persist } from "zustand/middleware";

import { asyncStorage } from "@/lib/storage";
import { generateId } from "@/lib/id";
import { nowIso } from "@/lib/date";
import type { ChatMessage } from "@/types";

interface ChatState {
  messages: ChatMessage[];
  isSending: boolean;
  addMessage: (role: ChatMessage["role"], content: string, isError?: boolean) => ChatMessage;
  setSending: (value: boolean) => void;
  updateMessage: (id: string, content: string) => void;
  clear: () => void;
}

export const useChatStore = create<ChatState>()(
  persist(
    (set, get) => ({
      messages: [],
      isSending: false,

      addMessage: (role, content, isError) => {
        const message: ChatMessage = {
          id: generateId(),
          role,
          content,
          createdAt: nowIso(),
          isError,
        };
        set({ messages: [...get().messages, message] });
        return message;
      },

      setSending: (value) => set({ isSending: value }),

      updateMessage: (id, content) =>
        set((state) => ({
          messages: state.messages.map((m) => (m.id === id ? { ...m, content } : m)),
        })),

      clear: () => set({ messages: [] }),
    }),
    {
      name: "visatrack/chat",
      storage: asyncStorage,
      partialize: (state) => ({ messages: state.messages }),
    }
  )
);

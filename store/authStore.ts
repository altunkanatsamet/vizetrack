import { create } from "zustand";
import { persist } from "zustand/middleware";

import { asyncStorage } from "@/lib/storage";
import { generateId } from "@/lib/id";
import type { User } from "@/types";

export const DEMO_EMAIL = "demo@visatrack.app";
export const DEMO_PASSWORD = "demo1234";

interface StoredAccount {
  id: string;
  name: string;
  email: string;
  password: string;
  accountType: "individual" | "corporate";
}

interface AuthResult {
  success: boolean;
  error?: string;
}

interface AuthState {
  accounts: StoredAccount[];
  currentUser: User | null;
  isAuthenticated: boolean;
  hasHydrated: boolean;
  login: (email: string, password: string) => Promise<AuthResult>;
  register: (name: string, email: string, password: string) => Promise<AuthResult>;
  updateProfile: (patch: Partial<Pick<User, "name" | "email">>) => void;
  requestPasswordReset: (email: string) => Promise<AuthResult>;
  logout: () => void;
  factoryReset: () => void;
  setHasHydrated: (value: boolean) => void;
}

function seedAccounts(): StoredAccount[] {
  return [
    {
      id: "demo-user",
      name: "Ahmet Yılmaz",
      email: DEMO_EMAIL,
      password: DEMO_PASSWORD,
      accountType: "individual",
    },
  ];
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      accounts: seedAccounts(),
      currentUser: null,
      isAuthenticated: false,
      hasHydrated: false,

      login: async (email, password) => {
        await new Promise((r) => setTimeout(r, 700));
        const normalized = email.trim().toLowerCase();
        const account = get().accounts.find((a) => a.email.toLowerCase() === normalized);
        if (!account || account.password !== password) {
          return { success: false, error: "E-posta veya şifre hatalı." };
        }
        set({
          isAuthenticated: true,
          currentUser: {
            id: account.id,
            name: account.name,
            email: account.email,
            accountType: account.accountType,
          },
        });
        return { success: true };
      },

      register: async (name, email, password) => {
        await new Promise((r) => setTimeout(r, 700));
        const normalized = email.trim().toLowerCase();
        if (get().accounts.some((a) => a.email.toLowerCase() === normalized)) {
          return { success: false, error: "Bu e-posta adresi zaten kayıtlı." };
        }
        const account: StoredAccount = {
          id: generateId(),
          name: name.trim(),
          email: email.trim(),
          password,
          accountType: "individual",
        };
        set((state) => ({ accounts: [...state.accounts, account] }));
        set({
          isAuthenticated: true,
          currentUser: {
            id: account.id,
            name: account.name,
            email: account.email,
            accountType: account.accountType,
          },
        });
        return { success: true };
      },

      updateProfile: (patch) => {
        const user = get().currentUser;
        if (!user) return;
        const updated = { ...user, ...patch };
        set({
          currentUser: updated,
          accounts: get().accounts.map((a) =>
            a.id === user.id ? { ...a, name: updated.name, email: updated.email } : a
          ),
        });
      },

      requestPasswordReset: async (email) => {
        await new Promise((r) => setTimeout(r, 600));
        const normalized = email.trim().toLowerCase();
        const exists = get().accounts.some((a) => a.email.toLowerCase() === normalized);
        if (!exists) {
          return { success: false, error: "Bu e-posta adresine kayıtlı bir hesap bulunamadı." };
        }
        return { success: true };
      },

      logout: () => set({ isAuthenticated: false, currentUser: null }),

      factoryReset: () =>
        set({ accounts: seedAccounts(), currentUser: null, isAuthenticated: false }),

      setHasHydrated: (value) => set({ hasHydrated: value }),
    }),
    {
      name: "visatrack/auth",
      storage: asyncStorage,
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);

import { create } from "zustand";
import type { AuthState } from "@/types/auth.type";

export const useAuthStore = create<AuthState>()((set) => ({
  user: null,
  accessToken: null,
  isAuthenticated: false,
  isInitializing: true,

  setSession: (user, accessToken) =>
    set({ user, accessToken, isAuthenticated: true }),

  setUser: (user) => set({ user }),

  clearSession: () =>
    set({ user: null, accessToken: null, isAuthenticated: false }),

  finishInitializing: () => set({ isInitializing: false }),
}));

"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { User } from "@/types";

interface AuthState {
  user: User | null;
  login: (phone: string, countryCode: string) => void;
  setName: (name: string) => void;
  logout: () => void;
}

/** Mock auth. Swap the bodies for Supabase auth calls later. */
export const useAuth = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      login: (phone, countryCode) => set((s) => ({ user: { name: s.user?.phone === phone ? s.user.name : "", phone, countryCode } })),
      setName: (name) => set((s) => (s.user ? { user: { ...s.user, name } } : s)),
      logout: () => set({ user: null }),
    }),
    { name: "fixin-auth", skipHydration: true }
  )
);

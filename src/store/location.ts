"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { DEFAULT_ADDRESS } from "@/data/addresses";
import type { Address } from "@/types";

interface LocationState {
  current: Address;
  saved: Address[];
  setCurrent: (a: Address) => void;
  addSaved: (a: Address) => void;
  removeSaved: (id: string) => void;
}

export const useLocation = create<LocationState>()(
  persist(
    (set) => ({
      current: DEFAULT_ADDRESS,
      saved: [],
      setCurrent: (current) => set({ current }),
      addSaved: (a) => set((s) => ({ saved: [...s.saved.filter((x) => x.id !== a.id), a] })),
      removeSaved: (id) => set((s) => ({ saved: s.saved.filter((x) => x.id !== id) })),
    }),
    { name: "fixin-location", skipHydration: true }
  )
);

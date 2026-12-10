"use client";
import { create } from "zustand";

export type ModalState =
  | { type: "location" }
  | { type: "search"; query?: string }
  | { type: "subcategory"; tileId: string }
  | { type: "service"; serviceId: string; scrollTo?: "details" }
  | { type: "package"; serviceId: string }
  | { type: "confirm"; title: string; text?: string; confirmLabel: string; danger?: boolean; onConfirm: () => void };

export interface Toast {
  id: number;
  message: string;
  tone: "default" | "error";
}

interface UIState {
  hydrated: boolean;
  modal: ModalState | null;
  toasts: Toast[];
  pillHidden: boolean;
  setHydrated: () => void;
  openModal: (m: ModalState) => void;
  closeModal: () => void;
  toast: (message: string, tone?: Toast["tone"]) => void;
  hidePill: () => void;
  showPill: () => void;
}

let toastId = 0;

export const useUI = create<UIState>((set) => ({
  hydrated: false,
  modal: null,
  toasts: [],
  pillHidden: false,
  setHydrated: () => {
    let pillHidden = false;
    try {
      pillHidden = sessionStorage.getItem("fixin-pill-hidden") === "1";
    } catch {}
    set({ hydrated: true, pillHidden });
  },
  openModal: (modal) => set({ modal }),
  closeModal: () => set({ modal: null }),
  toast: (message, tone = "default") => {
    const id = ++toastId;
    set((s) => ({ toasts: [...s.toasts.slice(-2), { id, message, tone }] }));
    setTimeout(() => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })), 2400);
  },
  // "hidden for this session": survives reloads, resets when the tab closes or an item is added
  hidePill: () => {
    try {
      sessionStorage.setItem("fixin-pill-hidden", "1");
    } catch {}
    set({ pillHidden: true });
  },
  showPill: () => {
    try {
      sessionStorage.removeItem("fixin-pill-hidden");
    } catch {}
    set({ pillHidden: false });
  },
}));

export const toast = (message: string, tone?: Toast["tone"]) => useUI.getState().toast(message, tone);

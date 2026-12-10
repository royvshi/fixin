"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Booking } from "@/types";

interface BookingState {
  bookings: Booking[];
  add: (b: Booking) => void;
  cancel: (id: string) => void;
}

export const useBookings = create<BookingState>()(
  persist(
    (set) => ({
      bookings: [],
      add: (b) => set((s) => ({ bookings: [b, ...s.bookings] })),
      cancel: (id) => set((s) => ({ bookings: s.bookings.map((b) => (b.id === id ? { ...b, status: "Cancelled" } : b)) })),
    }),
    { name: "fixin-bookings", skipHydration: true }
  )
);

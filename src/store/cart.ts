"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem } from "@/types";
import { useUI } from "./ui";

interface CartState {
  items: CartItem[];
  /** selected tier per category, e.g. { "salon-women": "prime" } */
  tiers: Record<string, string>;
  /** add or replace a line; qty is added to an existing line unless replace=true */
  add: (item: Omit<CartItem, "qty">, qty?: number, replace?: boolean) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  setTier: (categoryId: string, tierId: string) => void;
}

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      tiers: {},
      add: (item, qty = 1, replace = false) => {
        useUI.getState().showPill();
        set((s) => {
          const existing = s.items.find((i) => i.key === item.key);
          if (existing)
            return { items: s.items.map((i) => (i.key === item.key ? { ...i, ...item, qty: replace ? i.qty : i.qty + qty } : i)) };
          return { items: [...s.items, { ...item, qty }] };
        });
      },
      setQty: (key, qty) =>
        set((s) => ({ items: qty <= 0 ? s.items.filter((i) => i.key !== key) : s.items.map((i) => (i.key === key ? { ...i, qty } : i)) })),
      remove: (key) => set((s) => ({ items: s.items.filter((i) => i.key !== key) })),
      clear: () => set({ items: [] }),
      setTier: (categoryId, tierId) => set((s) => ({ tiers: { ...s.tiers, [categoryId]: tierId } })),
    }),
    { name: "fixin-cart", skipHydration: true }
  )
);

// ---------- selectors ----------
export const cartTotal = (items: CartItem[]) => items.reduce((sum, i) => sum + i.price * i.qty, 0);
export const cartMrp = (items: CartItem[]) => items.reduce((sum, i) => sum + (i.originalPrice ?? i.price) * i.qty, 0);
export const cartCount = (items: CartItem[]) => items.reduce((sum, i) => sum + i.qty, 0);
export const cartDuration = (items: CartItem[]) => items.reduce((sum, i) => sum + i.duration * i.qty, 0);
export const groupByCategory = (items: CartItem[]) => {
  const map = new Map<string, CartItem[]>();
  items.forEach((i) => map.set(i.categoryId, [...(map.get(i.categoryId) ?? []), i]));
  return Array.from(map.entries()).map(([categoryId, list]) => ({ categoryId, items: list }));
};

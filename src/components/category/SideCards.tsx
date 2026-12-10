"use client";
import { BadgeCheck, Check, ChevronLeft, ChevronRight, Percent, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Stepper } from "@/components/ui/AddButton";
import { formatPrice } from "@/lib/utils";
import { cartTotal, useCart } from "@/store/cart";
import { useUI } from "@/store/ui";
import type { CartItem, Offer } from "@/types";

export function OffersCard({ offers }: { offers: Offer[] }) {
  const [i, setI] = useState(0);
  const o = offers[i];
  if (!o) return null;
  const step = (d: number) => setI((n) => (n + d + offers.length) % offers.length);
  return (
    <div className="card flex items-center gap-3 p-4">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-success text-white">
        <Percent className="h-4 w-4" />
      </span>
      <div className="min-w-0 flex-1" aria-live="polite">
        <p className="truncate text-sm font-semibold">{o.title}</p>
        <p className="truncate text-xs text-muted">{o.subtitle}</p>
      </div>
      <div className="flex shrink-0 items-center gap-0.5 text-xs text-muted">
        <button type="button" aria-label="Previous offer" onClick={() => step(-1)} className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-tile">
          <ChevronLeft className="h-4 w-4" />
        </button>
        <span>
          {i + 1}/{offers.length}
        </span>
        <button type="button" aria-label="Next offer" onClick={() => step(1)} className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-tile">
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export function PromiseCard() {
  return (
    <div className="card flex items-center gap-4 p-5">
      <div className="flex-1">
        <h2 className="text-base font-semibold">FixIn Promise</h2>
        <ul className="mt-2.5 space-y-2">
          {["Verified professionals", "Hassle-free booking", "Transparent pricing"].map((l) => (
            <li key={l} className="flex items-center gap-2 text-sm text-muted">
              <Check className="h-4 w-4 text-ink" /> {l}
            </li>
          ))}
        </ul>
      </div>
      <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-success-soft" aria-hidden>
        <BadgeCheck className="h-9 w-9 text-success" strokeWidth={1.5} />
      </span>
    </div>
  );
}

export function CartLine({ item }: { item: CartItem }) {
  const setQty = useCart((s) => s.setQty);
  const open = useUI((s) => s.openModal);
  const dec = () =>
    item.packageConfig && item.qty === 1
      ? open({ type: "confirm", title: "Remove item?", text: `${item.name} will be removed from your cart.`, confirmLabel: "Remove", danger: true, onConfirm: () => setQty(item.key, 0) })
      : setQty(item.key, item.qty - 1);
  return (
    <li className="flex items-center gap-3">
      <span className="min-w-0 flex-1 truncate text-sm" title={item.name}>
        {item.name}
      </span>
      <Stepper small qty={item.qty} onInc={() => setQty(item.key, item.qty + 1)} onDec={dec} label={item.name} />
      <span className="w-16 shrink-0 text-right text-sm">
        <span className="block font-medium">{formatPrice(item.price * item.qty)}</span>
        {item.originalPrice && item.originalPrice > item.price && <s className="block text-xs text-muted">{formatPrice(item.originalPrice * item.qty)}</s>}
      </span>
    </li>
  );
}

export function CartCard({ items }: { items: CartItem[] }) {
  if (!items.length)
    return (
      <div className="card flex flex-col items-center px-5 py-9 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-tile" aria-hidden>
          <ShoppingCart className="h-7 w-7 text-muted" strokeWidth={1.5} />
        </span>
        <p className="mt-3 text-sm text-muted">No items in your cart</p>
      </div>
    );
  return (
    <div className="card overflow-hidden">
      <div className="p-5">
        <h2 className="text-lg font-semibold">Cart</h2>
        <ul className="mt-4 space-y-4">
          {items.map((i) => (
            <CartLine key={i.key} item={i} />
          ))}
        </ul>
      </div>
      <div className="p-3 pt-0">
        <Link href="/checkout" className="btn-primary flex w-full !justify-between !px-4">
          <span>{formatPrice(cartTotal(items))}</span>
          <span>View Cart</span>
        </Link>
      </div>
    </div>
  );
}

"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { defaultPackageConfig } from "@/data/services";
import { packageItem, simpleItem } from "@/lib/cart";
import { cn } from "@/lib/utils";
import { useCart } from "@/store/cart";
import { toast, useUI } from "@/store/ui";
import type { Service } from "@/types";

export function Stepper({ qty, onInc, onDec, small, label = "item" }: { qty: number; onInc: () => void; onDec: () => void; small?: boolean; label?: string }) {
  const stop = (fn: () => void) => (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    fn();
  };
  return (
    <div
      className={cn(
        "inline-flex items-center justify-between rounded-btn border border-primary/30 bg-primary-soft font-semibold text-primary",
        small ? "h-7 w-[68px] text-xs" : "h-8 w-[76px] text-sm"
      )}
    >
      <button type="button" aria-label={`Decrease ${label}`} onClick={stop(onDec)} className="flex h-full w-7 items-center justify-center rounded-l-btn hover:bg-primary/10">
        <Minus className="h-3.5 w-3.5" />
      </button>
      <motion.span key={qty} initial={{ y: -6, opacity: 0 }} animate={{ y: 0, opacity: 1 }} aria-live="polite">
        {qty}
      </motion.span>
      <button type="button" aria-label={`Increase ${label}`} onClick={stop(onInc)} className="flex h-full w-7 items-center justify-center rounded-r-btn hover:bg-primary/10">
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

/** The one Add / stepper control used on every service card, row and modal. */
export function AddButton({ service, small, caption = true }: { service: Service; small?: boolean; caption?: boolean }) {
  const lines = useCart((s) => s.items).filter((i) => i.serviceId === service.id);
  const { add, setQty } = useCart.getState();
  const openModal = useUI((s) => s.openModal);
  const qty = lines.reduce((n, i) => n + i.qty, 0);
  const kind = service.packageGroups ? "package" : service.variants ? "multi" : "simple";
  const openOptions = () => openModal({ type: "service", serviceId: service.id });

  const onAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    if (kind === "multi") return openOptions();
    add(kind === "package" ? packageItem(service, defaultPackageConfig(service.packageGroups!)) : simpleItem(service));
    toast("Added to cart");
  };
  const inc = () => (kind === "multi" && lines.length !== 1 ? openOptions() : setQty(lines[0].key, lines[0].qty + 1));
  const dec = () => {
    if (kind === "multi" && lines.length !== 1) return openOptions();
    const line = lines[0];
    if (kind === "package" && line.qty === 1)
      return openModal({
        type: "confirm",
        title: "Remove item?",
        text: `${service.title} will be removed from your cart.`,
        confirmLabel: "Remove",
        danger: true,
        onConfirm: () => setQty(line.key, 0),
      });
    setQty(line.key, line.qty - 1);
  };

  return (
    <div className="flex flex-col items-center gap-1">
      <AnimatePresence mode="wait" initial={false}>
        {qty > 0 ? (
          <motion.div key="stepper" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }} transition={{ duration: 0.12 }}>
            <Stepper qty={qty} onInc={inc} onDec={dec} small={small} label={service.title} />
          </motion.div>
        ) : (
          <motion.button
            key="add"
            type="button"
            aria-label={`Add ${service.title}`}
            onClick={onAdd}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.12 }}
            className={cn(
              "rounded-btn border border-line bg-white font-semibold text-primary shadow-soft transition hover:bg-primary-soft active:scale-95",
              small ? "h-7 w-[68px] text-xs" : "h-8 w-[76px] text-sm"
            )}
          >
            Add
          </motion.button>
        )}
      </AnimatePresence>
      {caption && service.variants && <span className="text-[11px] leading-none text-muted">{service.variants.length} options</span>}
    </div>
  );
}

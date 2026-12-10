"use client";
import { AnimatePresence, motion } from "framer-motion";
import { ShoppingCart, X } from "lucide-react";
import Link from "next/link";
import { categoryBySlug } from "@/data/categories";
import { useShell } from "@/lib/shell";
import { cn } from "@/lib/utils";
import { cartCount, groupByCategory, useCart } from "@/store/cart";
import { useUI } from "@/store/ui";

export function MiniCartPill() {
  const items = useCart((s) => s.items);
  const { pillHidden, hidePill, modal } = useUI();
  const { city, showNav, onCategoryPage, onCheckout } = useShell();
  const count = cartCount(items);
  const groups = groupByCategory(items);
  const visible = count > 0 && !pillHidden && !onCategoryPage && !onCheckout && !modal;
  const last = items[items.length - 1];
  const href = groups.length <= 1 ? "/checkout" : `/${city}/s/${categoryBySlug(last?.categoryId ?? "")?.slug ?? ""}`;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 40, opacity: 0 }}
          className={cn("fixed inset-x-0 z-50 flex justify-center px-4", showNav ? "bottom-[76px] md:bottom-[104px]" : "bottom-5")}
        >
          <div className="flex w-full max-w-[380px] items-center gap-3 rounded-card border border-line bg-white py-2.5 pl-3 pr-2 shadow-float">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-tile bg-tile">
              <ShoppingCart className="h-5 w-5" />
            </span>
            <span className="min-w-0 flex-1 leading-tight">
              <span className="block text-sm font-semibold">
                {count} item{count > 1 ? "s" : ""} in cart
              </span>
              <span className="block text-xs text-muted">
                from {groups.length} categor{groups.length > 1 ? "ies" : "y"}
              </span>
            </span>
            <Link href={href} className="btn-primary !px-5 !py-2">
              View
            </Link>
            <button type="button" aria-label="Hide cart" onClick={hidePill} className="flex h-8 w-8 items-center justify-center rounded-full text-muted hover:bg-tile">
              <X className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

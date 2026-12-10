"use client";
import dynamic from "next/dynamic";
import { useEffect } from "react";
import { useAuth } from "@/store/auth";
import { useBookings } from "@/store/bookings";
import { useCart } from "@/store/cart";
import { useLocation } from "@/store/location";
import { useUI } from "@/store/ui";
import { BottomNav } from "./BottomNav";
import { Splash } from "./Splash";

// Overlays are not needed for first paint, so they (and framer-motion) load after hydration.
const ModalHost = dynamic(() => import("@/components/modals/ModalHost").then((m) => m.ModalHost), { ssr: false });
const Toaster = dynamic(() => import("@/components/ui/Toaster").then((m) => m.Toaster), { ssr: false });
const MiniCartPill = dynamic(() => import("./MiniCartPill").then((m) => m.MiniCartPill), { ssr: false });

export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Persisted stores hydrate after mount so server and client HTML match.
    Promise.all([useCart.persist.rehydrate(), useLocation.persist.rehydrate(), useAuth.persist.rehydrate(), useBookings.persist.rehydrate()]).then(() =>
      useUI.getState().setHydrated()
    );
  }, []);

  return (
    <>
      {children}
      <MiniCartPill />
      <BottomNav />
      <ModalHost />
      <Toaster />
      <Splash />
    </>
  );
}

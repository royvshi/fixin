"use client";
import { MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation } from "@/store/location";

/** Mobile-only first-visit splash (CSS transitions only, so it costs nothing at load). */
export function Splash() {
  const [phase, setPhase] = useState<"off" | "on" | "fading">("off");
  const current = useLocation((s) => s.current);

  useEffect(() => {
    if (window.innerWidth >= 768 || localStorage.getItem("fixin-splash")) return;
    setPhase("on");
    // the flag is written when the splash ends so a re-run of this effect still dismisses it
    const t1 = setTimeout(() => {
      localStorage.setItem("fixin-splash", "1");
      setPhase("fading");
    }, 1500);
    const t2 = setTimeout(() => setPhase("off"), 1900);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (phase === "off") return null;
  return (
    <div
      role="status"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black px-8 text-center text-white transition-opacity duration-300 ${phase === "fading" ? "opacity-0" : "opacity-100"}`}
    >
      <span className="relative flex h-24 w-24 animate-bounce items-center justify-center [animation-iteration-count:1.5]">
        <span className="absolute bottom-1 h-3 w-14 rounded-[50%] bg-white/15" />
        <MapPin className="h-16 w-16 fill-primary text-white" strokeWidth={1.2} />
      </span>
      <p className="mt-6 text-sm font-semibold text-[#3DDC97]">Delivering service at</p>
      <p className="mt-1 text-2xl font-bold">{current.short}</p>
      <p className="mt-1 text-sm text-white/60">{current.full}</p>
    </div>
  );
}

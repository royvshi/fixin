"use client";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Children, useCallback, useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function ArrowButton({ dir, onClick, className }: { dir: "prev" | "next"; onClick: () => void; className?: string }) {
  const Icon = dir === "prev" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      aria-label={dir === "prev" ? "Scroll back" : "Scroll forward"}
      onClick={onClick}
      className={cn(
        "absolute top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white text-ink shadow-soft transition hover:bg-tile md:flex",
        dir === "prev" ? "-left-4" : "-right-4",
        className
      )}
    >
      <Icon className="h-5 w-5" />
    </button>
  );
}

/** Horizontal Embla rail. Arrows scroll one viewport width and hide at the ends. */
export function Rail({ children, gap = "gap-4", arrowClass, label }: { children: React.ReactNode; gap?: string; arrowClass?: string; label?: string }) {
  const [ref, embla] = useEmblaCarousel({ align: "start", dragFree: true, containScroll: "trimSnaps", slidesToScroll: "auto" });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const sync = useCallback(() => {
    if (!embla) return;
    setCanPrev(embla.canScrollPrev());
    setCanNext(embla.canScrollNext());
  }, [embla]);

  useEffect(() => {
    if (!embla) return;
    sync();
    embla.on("select", sync).on("reInit", sync).on("settle", sync);
    return () => {
      embla.off("select", sync).off("reInit", sync).off("settle", sync);
    };
  }, [embla, sync]);

  return (
    <div className="relative" role="region" aria-label={label}>
      <div ref={ref} className="overflow-hidden">
        <div className={cn("flex touch-pan-y", gap)}>
          {Children.map(children, (child) => child && <div className="min-w-0 shrink-0">{child}</div>)}
        </div>
      </div>
      {canPrev && <ArrowButton dir="prev" onClick={() => embla?.scrollPrev()} className={arrowClass} />}
      {canNext && <ArrowButton dir="next" onClick={() => embla?.scrollNext()} className={arrowClass} />}
    </div>
  );
}

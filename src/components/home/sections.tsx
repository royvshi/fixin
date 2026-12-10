"use client";
import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import { Check, ChevronRight, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { RailSkeleton, Tag } from "@/components/ui/bits";
import { Img } from "@/components/ui/Img";
import { categoryBySlug } from "@/data/categories";
import { useInView } from "@/lib/hooks";
import { categoryHref, useShell } from "@/lib/shell";
import { cn } from "@/lib/utils";
import { useUI } from "@/store/ui";
import type { Banner, HomeTile } from "@/types";
import { BannerCard } from "./banner";

export function Section({ title, subtitle, seeAll, children, id }: { title: string; subtitle?: string; seeAll?: string; children: React.ReactNode; id?: string }) {
  return (
    <section id={id} className="container-page mt-12 md:mt-16">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight md:text-[32px] md:leading-10">{title}</h2>
          {subtitle && <p className="mt-1 text-sm text-muted md:text-base">{subtitle}</p>}
        </div>
        {seeAll && (
          <Link href={seeAll} className="flex shrink-0 items-center gap-0.5 rounded-btn px-2 py-1 text-sm font-semibold text-primary hover:bg-primary-soft">
            See all <ChevronRight className="h-4 w-4" />
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

/** Defers rendering of below-the-fold rails until they approach the viewport. */
export function Lazy({ children, skeleton }: { children: React.ReactNode; skeleton?: React.ReactNode }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return <div ref={ref}>{inView ? children : skeleton ?? <RailSkeleton />}</div>;
}

export function Tile({ tile, onPick, size = "md" }: { tile: HomeTile; onPick?: () => void; size?: "md" | "lg" }) {
  const { city } = useShell();
  const router = useRouter();
  const open = useUI((s) => s.openModal);
  const click = () => {
    onPick?.();
    if (tile.categorySlugs.length === 1) {
      const c = categoryBySlug(tile.categorySlugs[0]);
      if (c) router.push(categoryHref(city, c));
    } else open({ type: "subcategory", tileId: tile.id });
  };
  return (
    <button type="button" onClick={click} className="group flex w-full flex-col items-center text-center">
      <span className={cn("relative block w-full rounded-tile bg-tile transition group-hover:-translate-y-0.5 group-hover:shadow-lift group-active:scale-95", size === "lg" ? "aspect-[4/3]" : "aspect-square")}>
        <span className="absolute inset-0 overflow-hidden rounded-tile">
          <Img src={tile.image} alt="" sizes="(max-width: 768px) 25vw, 130px" />
        </span>
        {tile.tag && <Tag tone={tile.tagTone ?? "green"} className="absolute -top-2 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap shadow-soft">{tile.tag}</Tag>}
        {tile.badge && <span className="absolute -bottom-2 left-1/2 z-10 -translate-x-1/2 animate-pulseBadge whitespace-nowrap rounded-full bg-primary px-2 py-0.5 text-[9px] font-semibold text-white shadow-soft">{tile.badge}</span>}
      </span>
      <span className="mt-3 line-clamp-2 text-[11px] leading-tight text-ink md:text-xs">{tile.label}</span>
    </button>
  );
}

export function CategoryGrid({ tiles }: { tiles: HomeTile[] }) {
  const main = tiles.filter((t) => t.group === "main");
  const smart = tiles.filter((t) => t.group === "smart");
  return (
    <div id="categories" className="scroll-mt-24 md:rounded-card md:border md:border-line md:p-6">
      <h2 className="mb-5 hidden text-xl font-semibold text-muted md:block">What are you looking for?</h2>
      <div className="grid grid-cols-4 gap-x-3 gap-y-5 md:gap-x-4">
        {main.map((t) => (
          <Tile key={t.id} tile={t} />
        ))}
      </div>
      <h3 className="mb-4 mt-7 text-base font-semibold md:text-lg">Smart Products</h3>
      <div className="grid grid-cols-4 gap-x-3 gap-y-5 md:gap-x-4">
        {smart.map((t) => (
          <Tile key={t.id} tile={t} />
        ))}
      </div>
    </div>
  );
}

/** Auto-rotating banner carousel: 4 s interval, pauses on hover, segmented progress. */
export function PromoCarousel({ banners, className }: { banners: Banner[]; className?: string }) {
  const [ref, embla] = useEmblaCarousel({ loop: true }, [Autoplay({ delay: 4000, stopOnInteraction: false, stopOnMouseEnter: true })]);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (!embla) return;
    const on = () => setIndex(embla.selectedScrollSnap());
    embla.on("select", on);
    return () => {
      embla.off("select", on);
    };
  }, [embla]);

  return (
    <div className={cn("relative overflow-hidden rounded-card", className)} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} role="region" aria-roledescription="carousel" aria-label="Offers">
      <div ref={ref} className="h-full overflow-hidden">
        <div className="flex h-full">
          {banners.map((b, i) => (
            <div key={b.id} className="h-full min-w-0 shrink-0 grow-0 basis-full">
              <BannerCard banner={b} className="h-full rounded-none" sizes="(max-width: 768px) 60vw, 320px" priority={i === 0} />
            </div>
          ))}
        </div>
      </div>
      <div className="absolute bottom-1 right-4 z-10 flex gap-1.5">
        {banners.map((b, i) => (
          <button key={b.id} type="button" aria-label={`Show offer ${i + 1}`} aria-current={i === index} onClick={() => embla?.scrollTo(i)} className="flex h-6 w-6 items-center">
            <span className="block h-1 w-full overflow-hidden rounded-full bg-black/25">
              {i === index && (
                <span key={`${index}-${paused}`} className="block h-full rounded-full bg-white" style={{ animation: paused ? undefined : "progress 4s linear forwards", width: paused ? "100%" : undefined }} />
              )}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function Promises() {
  const lines = ["Trained & experienced professionals", "Vetted & background-verified", "Transparent & fixed pricing", "Warranty on all repair jobs"];
  return (
    <div className="card flex items-center gap-5 p-5 md:p-6">
      <div className="flex-1">
        <h2 className="text-lg font-semibold">Our promises</h2>
        <ul className="mt-3 space-y-2">
          {lines.map((l) => (
            <li key={l} className="flex items-center gap-2.5 text-sm text-muted">
              <Check className="h-4 w-4 shrink-0 text-ink" /> {l}
            </li>
          ))}
        </ul>
      </div>
      <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-primary-soft" aria-hidden>
        <ShieldCheck className="h-10 w-10 text-primary" strokeWidth={1.5} />
      </span>
    </div>
  );
}

export function WideBanner({ banner }: { banner: Banner }) {
  return (
    <div className="container-page mt-12 md:mt-16">
      <BannerCard banner={banner} className="h-[190px] md:h-[260px] [&_h3]:md:text-4xl [&_p]:md:text-base" sizes="(max-width: 768px) 50vw, 560px" />
    </div>
  );
}

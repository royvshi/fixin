"use client";
import Link from "next/link";
import { Img } from "@/components/ui/Img";
import { categoryBySlug } from "@/data/categories";
import { categoryHref, useShell } from "@/lib/shell";
import { cn } from "@/lib/utils";
import type { Banner } from "@/types";

export const useCategoryHref = () => {
  const { city } = useShell();
  return (slug: string) => {
    const c = categoryBySlug(slug);
    return c ? categoryHref(city, c) : `/${city}`;
  };
};

export function BannerCard({ banner, className, sizes = "(max-width: 768px) 90vw, 400px", priority }: { banner: Banner; className?: string; sizes?: string; priority?: boolean }) {
  const href = useCategoryHref();
  return (
    <Link
      href={href(banner.categorySlug)}
      className={cn("group relative flex overflow-hidden rounded-card", className)}
      style={{ background: banner.bg, color: banner.dark ? "#fff" : "#0F0F0F" }}
    >
      <div className="relative z-10 flex w-[58%] flex-col justify-center p-5 md:p-6">
        <h3 className="text-lg font-bold leading-tight md:text-xl">{banner.title}</h3>
        <p className={cn("mt-1.5 text-xs md:text-sm", banner.dark ? "text-white/80" : "text-muted")}>{banner.subtitle}</p>
        <span className={cn("mt-4 w-fit rounded-btn px-3.5 py-2 text-xs font-semibold", banner.dark ? "bg-white text-ink" : "bg-ink text-white")}>{banner.cta}</span>
      </div>
      <div className="absolute inset-y-0 right-0 w-[46%]">
        <Img src={banner.image} alt="" sizes={sizes} priority={priority} className="transition duration-500 group-hover:scale-105" />
        <div className="absolute inset-0" style={{ background: `linear-gradient(90deg, ${banner.bg} 0%, transparent 45%)` }} />
      </div>
    </Link>
  );
}

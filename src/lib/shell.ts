"use client";
import { usePathname, useRouter } from "next/navigation";
import { useCallback } from "react";
import { cityBySlug, DEFAULT_CITY } from "@/data/cities";
import { verticalBySlug } from "@/data/verticals";
import type { Category } from "@/types";

let lastCity = DEFAULT_CITY;

/** Derives city / nav visibility from the current URL. */
export function useShell() {
  const pathname = usePathname() ?? "/";
  const seg = pathname.split("/").filter(Boolean);
  const onCityRoute = !!cityBySlug(seg[0] ?? "");
  if (onCityRoute) lastCity = seg[0];
  const vertical = onCityRoute && seg.length === 2 && verticalBySlug(seg[1]) ? seg[1] : null;
  return {
    pathname,
    city: lastCity,
    vertical,
    isHome: onCityRoute && seg.length === 1,
    showNav: onCityRoute && (seg.length === 1 || !!vertical),
    onCategoryPage: onCityRoute && seg[1] === "s",
    onCheckout: pathname.startsWith("/checkout") || pathname.startsWith("/auth") || pathname.startsWith("/booking/"),
  };
}

export const categoryHref = (city: string, c: Category) => (c.tiers?.length ? `/${city}/c/${c.slug}` : `/${city}/s/${c.slug}`);
export const serviceHref = (city: string, slug: string) => `/${city}/s/${slug}`;

/** router.back() with a fallback to home when there is no history. */
export function useBack(fallback = "/") {
  const router = useRouter();
  return useCallback(() => {
    if (typeof window !== "undefined" && window.history.length > 1) router.back();
    else router.push(fallback);
  }, [router, fallback]);
}

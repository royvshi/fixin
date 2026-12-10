const inr = new Intl.NumberFormat("en-IN");

export const formatPrice = (n: number) => `₹${inr.format(Math.round(n))}`;

export function abbreviate(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(n >= 10_000 ? 0 : 1).replace(/\.0$/, "")}K`;
  return String(n);
}

export function formatDuration(mins: number): string {
  if (mins < 60) return `${mins} mins`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `${h} hr${h > 1 ? "s" : ""}${m ? ` ${m} mins` : ""}`;
}

export const cn = (...parts: (string | false | null | undefined)[]) => parts.filter(Boolean).join(" ");

export const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Tiny grey blur placeholder shared by every next/image */
export const BLUR =
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPjxyZWN0IHdpZHRoPSI4IiBoZWlnaHQ9IjgiIGZpbGw9IiNlZWVlZWUiLz48L3N2Zz4=";

export const titleCase = (slug: string) =>
  slug
    .split("-")
    .map((w) => (w === "ncr" ? "NCR" : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(" ");

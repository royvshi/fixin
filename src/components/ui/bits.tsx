import { Star } from "lucide-react";
import { abbreviate, cn, formatPrice } from "@/lib/utils";

export function Rating({ rating, count, unit = "", className }: { rating: number; count?: number; unit?: string; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1 text-xs text-muted", className)}>
      <Star aria-hidden className="h-3 w-3 fill-star text-star" />
      <span>
        {rating.toFixed(2)}
        {count !== undefined && ` (${abbreviate(count)}${unit ? ` ${unit}` : ""})`}
      </span>
    </span>
  );
}

export function Price({ price, original, prefix, className }: { price: number; original?: number; prefix?: string; className?: string }) {
  return (
    <span className={cn("inline-flex items-baseline gap-1.5 text-sm", className)}>
      <span className="font-semibold text-ink">
        {prefix && <span className="font-normal text-muted">{prefix} </span>}
        {formatPrice(price)}
      </span>
      {original && original > price && <s className="text-xs text-muted">{formatPrice(original)}</s>}
    </span>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden className={cn("skeleton", className)} />;
}

export function RailSkeleton({ count = 5, className = "h-44 w-40" }: { count?: number; className?: string }) {
  return (
    <div className="flex gap-4 overflow-hidden" role="status" aria-busy="true" aria-label="Loading">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="shrink-0 space-y-2">
          <Skeleton className={className} />
          <Skeleton className="h-3 w-28" />
          <Skeleton className="h-3 w-16" />
        </div>
      ))}
    </div>
  );
}

export function Tag({ children, tone = "green", className }: { children: React.ReactNode; tone?: "green" | "red" | "purple" | "gold"; className?: string }) {
  const tones = {
    green: "bg-success-soft text-success",
    red: "bg-danger text-white",
    purple: "bg-primary-soft text-primary",
    gold: "bg-[#FBF1D6] text-[#8A6100]",
  };
  return <span className={cn("inline-block rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase leading-tight tracking-wide", tones[tone], className)}>{children}</span>;
}

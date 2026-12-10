import { cn } from "@/lib/utils";

export function LogoMark({ size = 36, className }: { size?: number; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("inline-flex shrink-0 items-center justify-center rounded-[10px] bg-ink font-bold tracking-tight text-white", className)}
      style={{ width: size, height: size, fontSize: size * 0.42 }}
    >
      FI
    </span>
  );
}

export function Logo({ size = 36, wordmark = true }: { size?: number; wordmark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2">
      <LogoMark size={size} />
      {wordmark && (
        <span className="text-[19px] font-bold leading-none tracking-tight text-ink">
          Fix<span className="text-primary">In</span>
          <span className="sr-only"> home</span>
        </span>
      )}
    </span>
  );
}

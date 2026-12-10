"use client";
import { ArrowLeft, ChevronDown, MapPin, Search, User } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { useBack, useShell } from "@/lib/shell";
import { cn } from "@/lib/utils";
import { useLocation } from "@/store/location";
import { useUI } from "@/store/ui";

export function BackButton({ className, fallback }: { className?: string; fallback?: string }) {
  const back = useBack(fallback);
  return (
    <button type="button" aria-label="Go back" onClick={back} className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-white transition hover:bg-tile", className)}>
      <ArrowLeft className="h-5 w-5" />
    </button>
  );
}

export function LocationButton({ pill, light }: { pill?: boolean; light?: boolean }) {
  const current = useLocation((s) => s.current);
  const open = useUI((s) => s.openModal);
  return (
    <button
      type="button"
      onClick={() => open({ type: "location" })}
      className={cn(
        "flex min-w-0 max-w-[260px] items-center gap-2 text-left transition",
        pill ? "rounded-btn border border-line px-3 py-2 hover:bg-tile" : "rounded-btn px-1 py-1 hover:opacity-80"
      )}
    >
      <span className="sr-only">Change location, currently </span>
      {pill && <MapPin className="h-4 w-4 shrink-0 text-muted" />}
      <span className="min-w-0">
        <span className={cn("flex items-center gap-1 text-sm font-bold leading-tight", light ? "text-white" : "text-ink")}>
          <span className="truncate">{current.short}</span>
          <ChevronDown className="h-4 w-4 shrink-0" />
        </span>
        {!pill && <span className={cn("block truncate text-xs leading-tight", light ? "text-white/80" : "text-muted")}>{current.full}</span>}
      </span>
    </button>
  );
}

export function SearchBar({ placeholder = "Search for a service", className }: { placeholder?: string; className?: string }) {
  const open = useUI((s) => s.openModal);
  return (
    <button
      type="button"
      onClick={() => open({ type: "search" })}
      className={cn("flex h-11 w-full items-center gap-2.5 rounded-btn border border-line bg-white px-3 text-left text-sm text-muted transition hover:border-muted/50", className)}
    >
      <Search className="h-4 w-4 shrink-0" />
      <span className="truncate">{placeholder}</span>
    </button>
  );
}

export function ProfileButton({ className }: { className?: string }) {
  return (
    <Link href="/profile" aria-label="Profile" className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-white transition hover:bg-tile", className)}>
      <User className="h-5 w-5" />
    </Link>
  );
}

interface Props {
  variant?: "main" | "category" | "simple";
  title?: string;
  categoryName?: string;
  back?: boolean;
  /** hide on mobile (home uses the hero header instead) */
  desktopOnly?: boolean;
}

export function Header({ variant = "main", title, categoryName, back, desktopOnly }: Props) {
  const { city } = useShell();
  const open = useUI((s) => s.openModal);
  const home = `/${city}`;

  if (variant === "simple")
    return (
      <header className="sticky top-0 z-40 border-b border-line bg-white">
        <div className="container-page flex h-16 items-center gap-4">
          {back && <BackButton fallback={home} />}
          <Link href={home}>
            <Logo />
          </Link>
          {title && <span className="border-l border-line pl-4 text-lg font-semibold">{title}</span>}
        </div>
      </header>
    );

  const isCat = variant === "category";
  return (
    <header className={cn("sticky top-0 z-40 border-b border-line bg-white", desktopOnly && "hidden md:block")}>
      {/* desktop */}
      <div className="container-page hidden h-[72px] items-center gap-6 md:flex">
        <Link href={home} className="shrink-0">
          <Logo />
        </Link>
        <div className="ml-auto flex min-w-0 items-center gap-4">
          <LocationButton pill={isCat} />
          <div className="w-[300px] lg:w-[360px]">
            <SearchBar placeholder={isCat && categoryName ? `Search in ${categoryName}` : undefined} />
          </div>
          <ProfileButton />
        </div>
      </div>
      {/* mobile */}
      {isCat ? (
        <div className="flex h-14 items-center gap-3 px-4 md:hidden">
          <BackButton fallback={home} className="border-0" />
          <span className="min-w-0 flex-1 truncate text-base font-semibold">{categoryName}</span>
          <button type="button" aria-label={`Search in ${categoryName}`} onClick={() => open({ type: "search" })} className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-tile">
            <Search className="h-5 w-5" />
          </button>
        </div>
      ) : (
        <div className="space-y-3 px-4 py-3 md:hidden">
          <div className="flex items-center justify-between gap-3">
            <LocationButton />
            <ProfileButton />
          </div>
          <SearchBar />
        </div>
      )}
    </header>
  );
}

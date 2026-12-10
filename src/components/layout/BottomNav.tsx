"use client";
import { Cpu, Flower2, HandHelping, SprayCan, Wrench } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { LogoMark } from "@/components/ui/Logo";
import { useShell } from "@/lib/shell";
import { cn } from "@/lib/utils";

const TABS = [
  { slug: "", label: "Home", Icon: null },
  { slug: "househelp", label: "Househelp", Icon: HandHelping },
  { slug: "beauty", label: "Beauty", Icon: Flower2 },
  { slug: "native", label: "Native", Icon: Cpu },
  { slug: "cleaning", label: "Cleaning", Icon: SprayCan },
  { slug: "repairs", label: "Repairs", Icon: Wrench },
];

/** Remembers and restores the scroll position of each tab. */
const scrollMemory = new Map<string, number>();

export function BottomNav() {
  const { city, vertical, showNav, pathname } = useShell();
  const restored = useRef("");

  useEffect(() => {
    if (!showNav || restored.current === pathname) return;
    restored.current = pathname;
    const y = scrollMemory.get(pathname) ?? 0;
    let tries = 0;
    const tick = () => {
      window.scrollTo(0, y);
      if (Math.abs(window.scrollY - y) > 4 && tries++ < 25) setTimeout(tick, 60);
    };
    tick();
  }, [pathname, showNav]);

  if (!showNav) return null;
  return (
    <nav
      aria-label="Main"
      className="pb-safe fixed inset-x-0 bottom-0 z-50 border-t border-line bg-white md:inset-x-auto md:bottom-5 md:left-1/2 md:-translate-x-1/2 md:rounded-full md:border md:px-2 md:shadow-float"
    >
      <ul className="flex items-stretch justify-around md:gap-1">
        {TABS.map(({ slug, label, Icon }) => {
          const active = (vertical ?? "") === slug;
          return (
            <li key={label} className="flex-1 md:flex-none">
              <Link
                href={`/${city}${slug ? `/${slug}` : ""}`}
                scroll={false}
                aria-current={active ? "page" : undefined}
                onClick={() => scrollMemory.set(pathname, window.scrollY)}
                className={cn(
                  "flex flex-col items-center gap-1 px-1 py-2 text-[11px] transition md:w-[84px] md:rounded-full md:py-2.5",
                  active ? "font-bold text-ink" : "font-medium text-muted hover:text-ink"
                )}
              >
                {Icon ? (
                  <Icon className={cn("h-[22px] w-[22px]", active ? "stroke-[2.4]" : "stroke-[1.6]")} />
                ) : (
                  <LogoMark size={22} className={cn("rounded-md", !active && "bg-muted")} />
                )}
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

"use client";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { BackButton } from "@/components/layout/Header";
import { Skeleton, Tag } from "@/components/ui/bits";
import { Img } from "@/components/ui/Img";
import { Logo } from "@/components/ui/Logo";
import { api } from "@/lib/api";
import { useApi } from "@/lib/hooks";
import { formatPrice } from "@/lib/utils";

export function TierPage({ city, slug }: { city: string; slug: string }) {
  const { data, loading } = useApi(() => api.getCategory(slug), [slug]);
  const category = data?.category;

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-white">
        <div className="container-page flex h-16 max-w-[860px] items-center gap-4">
          <BackButton fallback={`/${city}`} />
          <Link href={`/${city}`}>
            <Logo />
          </Link>
          <span className="truncate border-l border-line pl-4 text-lg font-semibold">{category?.name}</span>
        </div>
      </header>
      <main id="main" className="container-page max-w-[860px] py-6 pb-28">
        {loading || !category ? (
          <div className="space-y-5" aria-busy="true">
            <Skeleton className="h-56 w-full rounded-card" />
            <Skeleton className="h-36 w-full rounded-card" />
            <Skeleton className="h-36 w-full rounded-card" />
          </div>
        ) : (
          <>
            <div className="relative h-52 overflow-hidden rounded-card bg-[#3A1F4D] text-white md:h-64">
              <div className="absolute inset-y-0 right-0 w-1/2">
                <Img src={category.image} alt="" sizes="430px" priority />
                <div className="absolute inset-0 bg-gradient-to-r from-[#3A1F4D] to-transparent" />
              </div>
              <div className="relative flex h-full max-w-[62%] flex-col justify-center p-6 md:p-8">
                <span className="w-fit rounded bg-white px-2 py-0.5 text-xs font-bold text-ink">20% off</span>
                <h1 className="mt-3 text-2xl font-bold leading-tight md:text-4xl">{category.name}</h1>
                <p className="mt-2 text-sm text-white/85">Extra 25% off for first-time users</p>
              </div>
            </div>

            <h2 className="mt-8 text-xl font-bold">Choose your experience</h2>
            <ul className="mt-4 space-y-4">
              {category.tiers?.map((t) => (
                <li key={t.id}>
                  <Link href={`/${city}/s/${category.slug}?tier=${t.id}`} className="card group flex items-center gap-4 p-4 transition hover:-translate-y-0.5 hover:shadow-lift md:gap-6 md:p-5">
                    <span className="relative h-24 w-24 shrink-0 overflow-hidden rounded-tile bg-tile md:h-32 md:w-32">
                      <Img src={t.image} alt="" sizes="128px" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="text-xl font-bold">{t.name}</span>
                        {t.badge && <Tag tone="gold">{t.badge}</Tag>}
                      </span>
                      <span className="mt-2 flex flex-wrap gap-1.5">
                        {t.brands.map((b) => (
                          <span key={b} className="rounded-full border border-line px-2 py-0.5 text-[11px] text-muted">
                            {b}
                          </span>
                        ))}
                      </span>
                      <span className="mt-2 block text-sm text-muted">{t.description}</span>
                      <span className="mt-2 block text-sm font-semibold">Starting at {formatPrice(t.startingAt)}</span>
                    </span>
                    <ChevronRight className="h-5 w-5 shrink-0 text-muted transition group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </main>
    </>
  );
}

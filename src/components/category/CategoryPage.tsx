"use client";
import Link from "next/link";
import { notFound, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Header } from "@/components/layout/Header";
import { Rating, Skeleton, Tag } from "@/components/ui/bits";
import { Img } from "@/components/ui/Img";
import { categoryDisplayName } from "@/data/categories";
import { api } from "@/lib/api";
import { useApi } from "@/lib/hooks";
import { smoothScrollTo } from "@/lib/scroll";
import { cn, formatPrice } from "@/lib/utils";
import { cartCount, cartTotal, useCart } from "@/store/cart";
import type { Section } from "@/types";
import { ServiceRow } from "./ServiceRow";
import { CartCard, OffersCard, PromiseCard } from "./SideCards";

function PageSkeleton() {
  return (
    <div className="container-page grid gap-8 py-8 lg:grid-cols-[300px_minmax(0,1fr)_340px]" aria-busy="true">
      <div className="space-y-4">
        <Skeleton className="h-10 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-[320px] w-full rounded-card" />
      </div>
      <div className="space-y-6">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="flex justify-between gap-4">
            <div className="flex-1 space-y-2">
              <Skeleton className="h-5 w-2/3" />
              <Skeleton className="h-4 w-1/3" />
              <Skeleton className="h-4 w-full" />
            </div>
            <Skeleton className="h-28 w-28" />
          </div>
        ))}
      </div>
      <div className="hidden space-y-4 lg:block">
        <Skeleton className="h-16 w-full rounded-card" />
        <Skeleton className="h-32 w-full rounded-card" />
        <Skeleton className="h-40 w-full rounded-card" />
      </div>
    </div>
  );
}

function SectionTile({ section, active, onClick, compact }: { section: Section; active: boolean; onClick: () => void; compact?: boolean }) {
  return (
    <button type="button" onClick={onClick} aria-current={active ? "true" : undefined} className={cn("group flex flex-col items-center text-center", compact && "w-[72px] shrink-0")}>
      <span className={cn("relative block aspect-square w-full overflow-hidden rounded-tile bg-tile ring-2 ring-offset-2 transition", active ? "ring-primary" : "ring-transparent group-hover:ring-line")}>
        <Img src={section.image} alt="" sizes="90px" />
        {section.badge && <span className="absolute inset-x-0 bottom-0 bg-success py-0.5 text-[9px] font-bold text-white">{section.badge}</span>}
      </span>
      <span className={cn("mt-2 line-clamp-2 text-[11px] leading-tight", active ? "font-semibold text-ink" : "text-muted")}>{section.title}</span>
    </button>
  );
}

export function CategoryPage({ slug }: { slug: string }) {
  const { data, loading } = useApi(() => api.getCategory(slug), [slug]);
  const tierParam = useSearchParams().get("tier");
  const storedTier = useCart((s) => s.tiers[slug]);
  const allItems = useCart((s) => s.items);
  const [active, setActive] = useState("");
  const clickLock = useRef(0);

  useEffect(() => {
    if (tierParam) useCart.getState().setTier(slug, tierParam);
  }, [tierParam, slug]);

  // scroll-spy: highlight the section currently under the header
  useEffect(() => {
    if (!data) return;
    setActive((a) => a || data.category.sections[0]?.id || "");
    const io = new IntersectionObserver(
      (entries) => {
        if (Date.now() < clickLock.current) return;
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(visible.target.id.replace("sec-", ""));
      },
      { rootMargin: "-140px 0px -55% 0px" }
    );
    data.category.sections.forEach((s) => {
      const el = document.getElementById(`sec-${s.id}`);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [data]);

  if (!loading && !data) notFound();
  if (loading || !data)
    return (
      <>
        <Header variant="category" categoryName="" />
        <PageSkeleton />
      </>
    );

  const { category, services, offers } = data;
  const name = categoryDisplayName(category, tierParam ?? storedTier);
  const items = allItems.filter((i) => i.categoryId === category.id);
  const sections = category.sections.filter((s) => services.some((x) => x.sectionId === s.id));
  const go = (id: string) => {
    setActive(id);
    clickLock.current = Date.now() + 900;
    smoothScrollTo(document.getElementById(`sec-${id}`));
  };

  const titleBlock = (
    <div>
      <h1 className="line-clamp-2 text-2xl font-bold leading-tight tracking-tight md:text-[32px] md:leading-[1.15]">{name}</h1>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
        <Rating rating={category.rating} count={category.bookings} unit="bookings" className="!text-sm" />
        <Tag className="shrink-0 whitespace-nowrap !normal-case !tracking-normal">Earliest · {category.earliest}</Tag>
      </div>
    </div>
  );

  return (
    <>
      <Header variant="category" categoryName={name} />
      <main id="main" className="container-page pb-28 lg:grid lg:grid-cols-[300px_minmax(0,1fr)_340px] lg:gap-8 lg:py-8">
        {/* left column */}
        <aside className="lg:sticky lg:top-[104px] lg:max-h-[calc(100vh-120px)] lg:self-start lg:overflow-y-auto lg:pr-1">
          <div className="py-5 lg:py-0">
            {titleBlock}
          </div>
          <div className="hidden lg:mt-6 lg:block lg:rounded-card lg:border lg:border-line lg:p-4">
            <h2 className="mb-4 text-sm font-semibold text-muted">Select a service</h2>
            <div className="grid grid-cols-3 gap-x-3 gap-y-4">
              {sections.map((s) => (
                <SectionTile key={s.id} section={s} active={active === s.id} onClick={() => go(s.id)} />
              ))}
            </div>
          </div>
        </aside>

        {/* mobile / tablet sticky strip */}
        <div className="no-scrollbar sticky top-14 z-30 -mx-4 flex gap-3 overflow-x-auto border-b border-line bg-white px-4 py-3 md:top-[72px] md:-mx-6 md:px-6 lg:hidden">
          {sections.map((s) => (
            <SectionTile key={s.id} compact section={s} active={active === s.id} onClick={() => go(s.id)} />
          ))}
        </div>

        {/* middle column */}
        <div className="min-w-0">
          <div className="space-y-3 pt-4 lg:hidden">
            <OffersCard offers={offers} />
            <PromiseCard />
          </div>
          {sections.map((s) => (
            <section key={s.id} id={`sec-${s.id}`} className="scroll-mt-[190px] pt-8 first:pt-6 lg:scroll-mt-[104px] lg:first:pt-0">
              <h2 className="text-xl font-bold tracking-tight md:text-2xl">{s.title}</h2>
              {s.promo && (
                <div className="relative mt-4 h-36 overflow-hidden rounded-card bg-tile md:h-44">
                  <Img src={s.promo.image} alt="" sizes="(max-width: 1024px) 100vw, 520px" />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
                  <div className="absolute inset-y-0 left-5 flex max-w-[60%] flex-col justify-center text-white">
                    <p className="text-lg font-bold leading-tight md:text-xl">{s.promo.title}</p>
                    <p className="mt-1 text-xs text-white/85 md:text-sm">{s.promo.subtitle}</p>
                  </div>
                </div>
              )}
              <div className="mt-1">
                {services
                  .filter((x) => x.sectionId === s.id)
                  .map((x) => (
                    <ServiceRow key={x.id} service={x} />
                  ))}
              </div>
            </section>
          ))}
        </div>

        {/* right column */}
        <aside className="hidden space-y-4 lg:sticky lg:top-[104px] lg:block lg:self-start">
          <OffersCard offers={offers} />
          <PromiseCard />
          <CartCard items={items} />
        </aside>
      </main>

      {/* mobile sticky cart bar */}
      {items.length > 0 && (
        <div className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white p-3 lg:hidden">
          <Link href="/checkout" className="btn-primary flex w-full !justify-between !px-4">
            <span>
              {formatPrice(cartTotal(items))} · {cartCount(items)} item{cartCount(items) > 1 ? "s" : ""}
            </span>
            <span>View cart</span>
          </Link>
        </div>
      )}
    </>
  );
}

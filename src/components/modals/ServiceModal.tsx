"use client";
import useEmblaCarousel from "embla-carousel-react";
import { Check, ChevronDown, ChevronLeft, ChevronRight, Star, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { AddButton, Stepper } from "@/components/ui/AddButton";
import { Price, Rating, Skeleton, Tag } from "@/components/ui/bits";
import { Img } from "@/components/ui/Img";
import { Rail } from "@/components/ui/Rail";
import { categoryBySlug } from "@/data/categories";
import { serviceContent } from "@/data/serviceContent";
import { defaultPackageConfig, packageTotals } from "@/data/services";
import { api } from "@/lib/api";
import { variantItem } from "@/lib/cart";
import { useApi } from "@/lib/hooks";
import { smoothScrollTo } from "@/lib/scroll";
import { abbreviate, cn, formatDuration, formatPrice } from "@/lib/utils";
import { cartCount, cartTotal, useCart } from "@/store/cart";
import { toast, useUI } from "@/store/ui";
import type { Review, Service, Variant } from "@/types";

function Gallery({ images }: { images: string[] }) {
  const [ref, embla] = useEmblaCarousel({ loop: true });
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (!embla) return;
    const on = () => setIndex(embla.selectedScrollSnap());
    embla.on("select", on);
    return () => {
      embla.off("select", on);
    };
  }, [embla]);
  const btn = "absolute top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-soft hover:bg-white";
  return (
    <div className="relative" role="region" aria-roledescription="carousel" aria-label="Service photos">
      <div ref={ref} className="overflow-hidden">
        <div className="flex">
          {images.map((src, i) => (
            <div key={i} className="relative h-56 min-w-0 shrink-0 grow-0 basis-full bg-tile md:h-72">
              <Img src={src} alt="" sizes="(max-width: 768px) 100vw, 640px" priority={i === 0} />
            </div>
          ))}
        </div>
      </div>
      <div className="absolute inset-x-4 top-3 flex gap-1.5">
        {images.map((_, i) => (
          <span key={i} className={cn("h-1 flex-1 rounded-full", i <= index ? "bg-white" : "bg-white/40")} />
        ))}
      </div>
      <button type="button" aria-label="Previous photo" onClick={() => embla?.scrollPrev()} className={cn(btn, "left-3")}>
        <ChevronLeft className="h-4 w-4" />
      </button>
      <button type="button" aria-label="Next photo" onClick={() => embla?.scrollNext()} className={cn(btn, "right-3")}>
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
}

function VariantCard({ service, variant }: { service: Service; variant: Variant }) {
  const item = variantItem(service, variant);
  const line = useCart((s) => s.items.find((i) => i.key === item.key));
  const { add, setQty } = useCart.getState();
  return (
    <div className="w-[150px] rounded-tile border border-line p-2.5">
      <div className="relative aspect-[4/3] overflow-hidden rounded-btn bg-tile">
        <Img src={variant.image} alt="" sizes="150px" />
      </div>
      <p className="mt-2 line-clamp-2 min-h-[2.5em] text-sm font-semibold leading-tight">{variant.name}</p>
      <Rating rating={variant.rating} count={variant.reviews} className="mt-1" />
      <p className="text-xs text-muted">{formatDuration(variant.duration)}</p>
      <div className="mt-2 flex items-center justify-between gap-1">
        <Price price={variant.price} original={variant.originalPrice} className="flex-col !items-start !gap-0" />
        {line ? (
          <Stepper small qty={line.qty} onInc={() => setQty(line.key, line.qty + 1)} onDec={() => setQty(line.key, line.qty - 1)} label={variant.name} />
        ) : (
          <button
            type="button"
            aria-label={`Add ${variant.name}`}
            onClick={() => {
              add(item);
              toast("Added to cart");
            }}
            className="h-7 w-[60px] rounded-btn border border-line bg-white text-xs font-semibold text-primary shadow-soft hover:bg-primary-soft"
          >
            Add
          </button>
        )}
      </div>
    </div>
  );
}

function Reviews({ service, reviews }: { service: Service; reviews: Review[] }) {
  const [filter, setFilter] = useState("All reviews");
  const [shown, setShown] = useState(4);
  const filters = ["All reviews", "Most detailed", "In my area", "Frequent users"];
  const list = useMemo(() => {
    if (filter === "Most detailed") return [...reviews].sort((a, b) => b.text.length - a.text.length);
    if (filter === "In my area") return reviews.filter((r) => r.area === "Sector 63" || r.area === "Indirapuram");
    if (filter === "Frequent users") return reviews.filter((r) => r.frequent);
    return reviews;
  }, [filter, reviews]);
  const five = Math.round(60 + (service.rating - 4.6) * 80);
  const bars = [five, Math.round((100 - five) * 0.6), Math.round((100 - five) * 0.22), Math.round((100 - five) * 0.1), Math.round((100 - five) * 0.08)];

  return (
    <section className="mt-8 border-t border-line pt-6">
      <div className="flex items-center gap-2">
        <Star className="h-6 w-6 fill-ink" />
        <span className="text-3xl font-bold">{service.rating.toFixed(2)}</span>
      </div>
      <p className="mt-1 text-sm text-muted">{abbreviate(service.reviews)} reviews</p>
      <ul className="mt-4 space-y-1.5" aria-label="Rating breakdown">
        {bars.map((pct, i) => (
          <li key={i} className="flex items-center gap-3 text-xs">
            <span className="flex w-6 items-center gap-0.5 font-medium">
              <Star className="h-3 w-3 fill-ink" /> {5 - i}
            </span>
            <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-tile">
              <span className="block h-full rounded-full bg-ink" style={{ width: `${pct}%` }} />
            </span>
            <span className="w-10 text-right text-muted">{abbreviate(Math.round((service.reviews * pct) / 100))}</span>
          </li>
        ))}
      </ul>
      <h3 className="mt-6 text-lg font-semibold">All reviews</h3>
      <div className="no-scrollbar -mx-5 mt-3 flex gap-2 overflow-x-auto px-5" role="tablist" aria-label="Review filters">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            role="tab"
            aria-selected={filter === f}
            onClick={() => {
              setFilter(f);
              setShown(4);
            }}
            className={cn("shrink-0 rounded-full border px-3.5 py-1.5 text-sm transition", filter === f ? "border-ink bg-ink text-white" : "border-line hover:bg-tile")}
          >
            {f}
          </button>
        ))}
      </div>
      <ul className="divide-y divide-line">
        {list.slice(0, shown).map((r, i) => (
          <li key={`${r.id}-${i}`} className="py-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-semibold">{r.name}</p>
                <p className="text-xs text-muted">
                  {r.date} • For {service.title}
                </p>
              </div>
              <span className={cn("flex items-center gap-1 rounded px-1.5 py-0.5 text-xs font-semibold text-white", r.rating >= 4 ? "bg-success" : "bg-[#B26B00]")}>
                <Star className="h-3 w-3 fill-white" /> {r.rating}
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted">{r.text}</p>
          </li>
        ))}
      </ul>
      {shown < list.length && (
        <button type="button" onClick={() => setShown((n) => n + 5)} className="btn-outline w-full">
          Load more
        </button>
      )}
    </section>
  );
}

function Faq({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <li className="border-b border-line">
      <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="flex w-full items-center justify-between gap-3 py-3.5 text-left text-sm font-medium">
        {q} <ChevronDown className={cn("h-4 w-4 shrink-0 transition", open && "rotate-180")} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden text-sm leading-relaxed text-muted">
            <span className="block pb-4">{a}</span>
          </motion.p>
        )}
      </AnimatePresence>
    </li>
  );
}

export function ServiceModalSkeleton() {
  return (
    <div aria-busy="true">
      <Skeleton className="h-56 w-full !rounded-none md:h-72" />
      <div className="space-y-3 p-5">
        <Skeleton className="h-6 w-2/3" />
        <Skeleton className="h-4 w-1/3" />
        <div className="flex gap-3 pt-2">
          <Skeleton className="h-44 w-[150px]" />
          <Skeleton className="h-44 w-[150px]" />
          <Skeleton className="h-44 w-[150px]" />
        </div>
        <Skeleton className="h-24 w-full" />
      </div>
    </div>
  );
}

export function ServiceModal({ serviceId, scrollTo }: { serviceId: string; scrollTo?: "details" }) {
  const { data, loading } = useApi(() => api.getService(serviceId), [serviceId]);
  const { data: reviews } = useApi(() => api.getReviews(serviceId), [serviceId]);
  const lines = useCart((s) => s.items).filter((i) => i.serviceId === serviceId);
  const open = useUI((s) => s.openModal);
  const details = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollTo === "details" && data) setTimeout(() => smoothScrollTo(details.current), 250);
  }, [scrollTo, data]);

  if (loading || !data) return <ServiceModalSkeleton />;
  const { service, related } = data;
  const category = categoryBySlug(service.categoryId)!;
  const content = serviceContent[category.verticalId] ?? serviceContent.repairs;
  const images = [service.image, ...(service.variants?.map((v) => v.image) ?? category.sections.map((s) => s.image))].filter((v, i, a) => a.indexOf(v) === i).slice(0, 4);
  const line = lines[0];
  const pkg = service.packageGroups ? packageTotals(service.packageGroups, line?.packageConfig ?? defaultPackageConfig(service.packageGroups)) : null;

  return (
    <div>
      <Gallery images={images} />
      <div className="p-5 md:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            {service.tag && <Tag tone={service.tag === "New" ? "red" : "green"} className="mb-1.5">{service.tag}</Tag>}
            <h2 className="text-xl font-bold leading-tight md:text-2xl">{service.title}</h2>
            <Rating rating={service.rating} count={service.reviews} unit="reviews" className="mt-1.5 !text-sm" />
            {!service.variants && (
              <p className="mt-1.5 flex items-center gap-2 text-sm">
                <Price price={pkg?.price ?? service.price} original={pkg?.mrp ?? service.originalPrice} />
                <span className="text-muted">• {formatDuration(pkg?.duration ?? service.duration)}</span>
              </p>
            )}
          </div>
          {!service.variants && <AddButton service={service} />}
        </div>

        {service.variants && (
          <div className="mt-5">
            <h3 className="mb-3 text-base font-semibold">Select an option</h3>
            <Rail gap="gap-3" arrowClass="!-right-3">
              {service.variants.map((v) => (
                <VariantCard key={v.id} service={service} variant={v} />
              ))}
            </Rail>
          </div>
        )}

        {pkg && (
          <div className="mt-5 rounded-tile bg-tile p-4">
            <ul className="space-y-1 text-sm">
              {pkg.lines.map((l) => (
                <li key={l.group}>
                  <span className="font-semibold">{l.group}:</span> <span className="text-muted">{l.names.join(", ")}</span>
                </li>
              ))}
            </ul>
            <button type="button" onClick={() => open({ type: "package", serviceId: service.id })} className="btn-outline mt-3 !py-2">
              Edit your package
            </button>
          </div>
        )}

        {lines.length > 0 && related.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-7">
            <h3 className="mb-3 text-base font-semibold">Frequently added together</h3>
            <Rail gap="gap-3" arrowClass="!-right-3">
              {related.map((r) => (
                <div key={r.id} className="w-[132px] rounded-tile border border-line p-2">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-btn bg-tile">
                    <Img src={r.image} alt="" sizes="132px" />
                  </div>
                  <p className="mt-2 line-clamp-2 min-h-[2.5em] text-xs font-semibold leading-tight">{r.title}</p>
                  <div className="mt-1.5 flex items-center justify-between">
                    <span className="text-xs font-semibold">{formatPrice(r.price)}</span>
                    <AddButton service={r} small caption={false} />
                  </div>
                </div>
              ))}
            </Rail>
          </motion.div>
        )}

        <div ref={details} className="scroll-mt-4 pt-7">
          <h3 className="text-lg font-semibold">About the service</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted">
            {(service.bullets.length ? service.bullets : ["A customisable bundle – pick exactly what you need and save on every add-on."]).map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>

        <h3 className="mt-7 text-lg font-semibold">How it works</h3>
        <ol className="mt-3 space-y-4">
          {content.howItWorks.map((s, i) => (
            <li key={s.title} className="flex gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-tile text-xs font-semibold">{i + 1}</span>
              <span>
                <span className="block text-sm font-semibold">{s.title}</span>
                <span className="block text-sm text-muted">{s.text}</span>
              </span>
            </li>
          ))}
        </ol>

        <div className="mt-7 grid gap-6 sm:grid-cols-2">
          <div>
            <h3 className="text-lg font-semibold">What&apos;s included</h3>
            <ul className="mt-2 space-y-2">
              {content.included.map((t) => (
                <li key={t} className="flex gap-2 text-sm text-muted">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" /> {t}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold">What&apos;s excluded</h3>
            <ul className="mt-2 space-y-2">
              {content.excluded.map((t) => (
                <li key={t} className="flex gap-2 text-sm text-muted">
                  <X className="mt-0.5 h-4 w-4 shrink-0 text-danger" /> {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <h3 className="mt-7 text-lg font-semibold">Brands we use</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {content.brands.map((b) => (
            <span key={b} className="rounded-btn border border-line px-3 py-1.5 text-sm font-medium">
              {b}
            </span>
          ))}
        </div>

        <h3 className="mt-7 text-lg font-semibold">Frequently asked questions</h3>
        <ul className="mt-1">
          {content.faqs.map((f) => (
            <Faq key={f.q} {...f} />
          ))}
        </ul>

        {reviews ? <Reviews service={service} reviews={reviews} /> : <Skeleton className="mt-8 h-40 w-full" />}
      </div>
    </div>
  );
}

/** Sticky footer shown once the cart has lines for this service. */
export function ServiceModalFooter({ serviceId, onDone }: { serviceId: string; onDone: () => void }) {
  const lines = useCart((s) => s.items).filter((i) => i.serviceId === serviceId);
  if (!lines.length) return null;
  const qty = cartCount(lines);
  return (
    <div className="flex shrink-0 items-center justify-between gap-4 border-t border-line bg-white px-5 py-3.5">
      <p className="flex items-center gap-3">
        <span className="flex h-7 min-w-7 items-center justify-center rounded bg-success-soft px-1.5 text-sm font-semibold text-success">{qty}</span>
        <span className="text-lg font-bold">{formatPrice(cartTotal(lines))}</span>
      </p>
      <button type="button" onClick={onDone} className="btn-primary min-w-[140px]">
        Done
      </button>
    </div>
  );
}

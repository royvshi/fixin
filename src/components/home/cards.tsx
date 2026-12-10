"use client";
import Link from "next/link";
import { AddButton } from "@/components/ui/AddButton";
import { Price, Rating, Tag } from "@/components/ui/bits";
import { Img } from "@/components/ui/Img";
import { formatDuration } from "@/lib/utils";
import { useUI } from "@/store/ui";
import type { Service } from "@/types";

export { BannerCard, useCategoryHref } from "./banner";

/** Service card used in every home / vertical rail. Opens the details modal. */
export function ServiceCard({ service }: { service: Service }) {
  const open = useUI((s) => s.openModal);
  const show = () => open({ type: "service", serviceId: service.id });
  return (
    <article className="group w-[164px] md:w-[212px]">
      <div className="relative">
        <button type="button" onClick={show} aria-label={`View ${service.title}`} className="relative block aspect-square w-full overflow-hidden rounded-tile bg-tile">
          <Img src={service.image} alt="" sizes="212px" className="transition duration-300 group-hover:scale-105" />
        </button>
        {service.tag && <Tag tone={service.tag === "New" ? "red" : "green"} className="pointer-events-none absolute left-2 top-2">{service.tag}</Tag>}
        <div className="absolute -bottom-4 right-3">
          <AddButton service={service} small caption={false} />
        </div>
      </div>
      <button type="button" onClick={show} className="mt-5 block w-full text-left">
        <h3 className="line-clamp-2 text-sm font-semibold leading-snug">{service.title}</h3>
        <div className="mt-1 flex flex-wrap items-center gap-x-1.5 text-xs text-muted">
          <Rating rating={service.rating} count={service.reviews} />
          <span aria-hidden>•</span>
          <span>{formatDuration(service.duration)}</span>
        </div>
        <Price className="mt-1" price={service.price} original={service.originalPrice} prefix={service.variants ? "Starts at" : undefined} />
        {service.variants && <span className="block text-[11px] text-muted">{service.variants.length} options</span>}
      </button>
    </article>
  );
}

export function ImageTile({ label, image, href, isNew }: { label: string; image: string; href: string; isNew?: boolean }) {
  return (
    <Link href={href} className="group block w-[150px] md:w-[196px]">
      <div className="relative aspect-[4/5] overflow-hidden rounded-tile bg-tile">
        <Img src={image} alt="" sizes="196px" className="transition duration-300 group-hover:scale-105" />
        {isNew && <Tag tone="red" className="absolute left-2 top-2">New</Tag>}
      </div>
      <p className="mt-2 text-sm font-semibold">{label}</p>
    </Link>
  );
}

export function StoryCard({ title, image, href }: { title: string; image: string; href: string }) {
  return (
    <Link href={href} className="group relative block h-[300px] w-[200px] overflow-hidden rounded-card bg-tile md:h-[360px] md:w-[236px]">
      <Img src={image} alt="" sizes="236px" className="transition duration-500 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
      <span className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-ink" aria-hidden>
        <svg viewBox="0 0 24 24" className="ml-0.5 h-3.5 w-3.5 fill-current"><path d="M6 4l14 8-14 8z" /></svg>
      </span>
      <p className="absolute inset-x-3 bottom-3 text-base font-semibold leading-snug text-white">{title}</p>
    </Link>
  );
}

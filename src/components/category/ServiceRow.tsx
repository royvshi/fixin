"use client";
import { AddButton } from "@/components/ui/AddButton";
import { Price, Rating, Tag } from "@/components/ui/bits";
import { Img } from "@/components/ui/Img";
import { defaultPackageConfig, packageTotals } from "@/data/services";
import { formatDuration } from "@/lib/utils";
import { useCart } from "@/store/cart";
import { useUI } from "@/store/ui";
import type { Service } from "@/types";

/** One service in the category page list: simple, multi-option or package. */
export function ServiceRow({ service }: { service: Service }) {
  const open = useUI((s) => s.openModal);
  const line = useCart((s) => s.items.find((i) => i.key === service.id));
  const pkg = service.packageGroups ? packageTotals(service.packageGroups, line?.packageConfig ?? defaultPackageConfig(service.packageGroups)) : null;
  const details = () => open({ type: "service", serviceId: service.id, scrollTo: "details" });

  return (
    <article className="flex justify-between gap-4 border-b border-line py-6 last:border-0">
      <div className="min-w-0 flex-1">
        {service.tag && (
          <Tag tone={service.tag === "New" ? "red" : service.tag === "PACKAGE" ? "purple" : "green"} className="mb-1.5">
            {service.tag}
          </Tag>
        )}
        <h3 className="text-base font-semibold leading-snug">{service.title}</h3>
        <Rating rating={service.rating} count={service.reviews} unit="reviews" className="mt-1" />
        <p className="mt-1 flex flex-wrap items-center gap-x-2 text-sm">
          <Price price={pkg?.price ?? service.price} original={pkg?.mrp ?? service.originalPrice} prefix={service.variants ? "Starts at" : undefined} />
          <span className="text-muted">• {formatDuration(pkg?.duration ?? service.duration)}</span>
        </p>
        <div className="my-3 border-t border-dashed border-line" />
        {pkg ? (
          <>
            <ul className="space-y-1 text-sm">
              {pkg.lines.map((l) => (
                <li key={l.group} className="text-muted">
                  <span className="font-semibold text-ink">{l.group}:</span> {l.names.join(", ")}
                </li>
              ))}
            </ul>
            <button type="button" onClick={() => open({ type: "package", serviceId: service.id })} className="btn-outline mt-4 !py-2">
              Edit your package
            </button>
          </>
        ) : (
          <>
            <ul className="list-disc space-y-1 pl-4 text-sm text-muted">
              {service.bullets.slice(0, 2).map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <button type="button" onClick={details} className="mt-3 rounded text-sm font-semibold text-primary hover:underline">
              View details
            </button>
          </>
        )}
      </div>
      <div className="relative h-fit shrink-0 pb-9">
        <button type="button" onClick={details} aria-label={`View ${service.title}`} className="relative block h-[104px] w-[104px] overflow-hidden rounded-tile bg-tile md:h-[128px] md:w-[128px]">
          <Img src={service.image} alt="" sizes="128px" />
        </button>
        <div className="absolute inset-x-0 top-[88px] flex justify-center md:top-[112px]">
          <AddButton service={service} />
        </div>
      </div>
    </article>
  );
}

"use client";
import { Clock } from "lucide-react";
import { useState } from "react";
import { defaultPackageConfig, packageTotals, serviceById } from "@/data/services";
import { packageItem } from "@/lib/cart";
import { formatDuration, formatPrice } from "@/lib/utils";
import { useCart } from "@/store/cart";
import { toast } from "@/store/ui";
import type { PackageConfig } from "@/types";

export function PackageModal({ serviceId, onClose }: { serviceId: string; onClose: () => void }) {
  const service = serviceById(serviceId);
  const line = useCart((s) => s.items.find((i) => i.key === serviceId));
  const [cfg, setCfg] = useState<PackageConfig>(() => line?.packageConfig ?? (service?.packageGroups ? defaultPackageConfig(service.packageGroups) : {}));
  if (!service?.packageGroups) return null;
  const groups = service.packageGroups;
  const t = packageTotals(groups, cfg);

  const toggle = (id: string, first: string) =>
    setCfg((c) => {
      const next = { ...c };
      if (id in next) delete next[id];
      else next[id] = first;
      return next;
    });

  const save = () => {
    useCart.getState().add(packageItem(service, cfg), 1, true);
    toast(line ? "Cart updated" : "Added to cart");
    onClose();
  };

  return (
    <div className="flex max-h-[80vh] flex-col">
      <div className="bg-primary-soft px-6 py-5">
        <h2 className="text-xl font-bold">{service.title}</h2>
        <p className="mt-1.5 flex items-center gap-1.5 text-sm text-muted" aria-live="polite">
          <Clock className="h-4 w-4" /> Service time: {t.duration ? formatDuration(t.duration) : "—"}
        </p>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-6 py-2">
        {groups.map((g) => (
          <fieldset key={g.id} className="border-b border-line py-4 last:border-0">
            <legend className="text-base font-semibold">{g.name}</legend>
            <ul className="mt-2 space-y-3">
              {g.items.map((o) => {
                const on = o.id in cfg;
                const delta = o.variants?.find((v) => v.id === cfg[o.id])?.delta ?? 0;
                return (
                  <li key={o.id} className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-sm">
                      <input type="checkbox" checked={on} onChange={() => toggle(o.id, o.variants?.[0].id ?? "")} className="h-[18px] w-[18px] shrink-0 accent-primary" />
                      <span className={on ? "" : "text-muted"}>{o.name}</span>
                    </label>
                    {on && o.variants && (
                      <select
                        aria-label={`${o.name} type`}
                        value={cfg[o.id]}
                        onChange={(e) => setCfg((c) => ({ ...c, [o.id]: e.target.value }))}
                        className="h-8 rounded-btn border border-line bg-white px-2 text-xs outline-none focus:border-primary"
                      >
                        {o.variants.map((v) => (
                          <option key={v.id} value={v.id}>
                            {v.name}
                            {v.delta ? ` (+${formatPrice(v.delta)})` : ""}
                          </option>
                        ))}
                      </select>
                    )}
                    <span className="w-16 text-right text-sm font-semibold">{formatPrice(o.price + delta)}</span>
                  </li>
                );
              })}
            </ul>
          </fieldset>
        ))}
      </div>
      {t.saving > 0 && (
        <p className="bg-success-soft px-6 py-2 text-center text-sm font-medium text-success" aria-live="polite">
          You are saving {formatPrice(t.saving)} in this package
        </p>
      )}
      <div className="flex items-center justify-between gap-4 border-t border-line px-6 py-4">
        <p aria-live="polite">
          <span className="text-lg font-bold">{formatPrice(t.price)}</span>
          {t.mrp > t.price && <s className="ml-2 text-sm text-muted">{formatPrice(t.mrp)}</s>}
        </p>
        <button type="button" onClick={save} disabled={t.count === 0} className="btn-primary min-w-[150px]">
          {line ? "Update cart" : "Add to cart"}
        </button>
      </div>
    </div>
  );
}

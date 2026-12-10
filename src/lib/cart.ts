import { packageTotals } from "@/data/services";
import type { CartItem, PackageConfig, Service, Variant } from "@/types";

type NewItem = Omit<CartItem, "qty">;

export const simpleItem = (s: Service): NewItem => ({
  key: s.id,
  serviceId: s.id,
  name: s.title,
  price: s.price,
  originalPrice: s.originalPrice,
  duration: s.duration,
  categoryId: s.categoryId,
});

export const variantItem = (s: Service, v: Variant): NewItem => ({
  key: `${s.id}:${v.id}`,
  serviceId: s.id,
  variantId: v.id,
  name: `${s.title} – ${v.name}`,
  price: v.price,
  originalPrice: v.originalPrice,
  duration: v.duration,
  categoryId: s.categoryId,
});

export const packageItem = (s: Service, cfg: PackageConfig): NewItem => {
  const t = packageTotals(s.packageGroups!, cfg);
  return {
    key: s.id,
    serviceId: s.id,
    packageConfig: cfg,
    name: s.title,
    price: t.price,
    originalPrice: t.mrp,
    duration: t.duration,
    categoryId: s.categoryId,
  };
};

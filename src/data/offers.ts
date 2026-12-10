import type { Offer } from "@/types";

export const offers: Offer[] = [
  { id: "o1", code: "FIRST25", title: "Get 25% off upto ₹150", subtitle: "Valid on first service", type: "percent", value: 25, maxDiscount: 150 },
  { id: "o2", code: "FIXIN100", title: "Flat ₹100 off above ₹999", subtitle: "Valid on all services", type: "flat", value: 100, minOrder: 999 },
  { id: "o3", code: "UPI50", title: "₹50 off on UPI payments", subtitle: "On orders above ₹499", type: "flat", value: 50, minOrder: 499 },
  { id: "o4", code: "BIGSAVE", title: "10% off upto ₹500", subtitle: "On orders above ₹2,999", type: "percent", value: 10, maxDiscount: 500, minOrder: 2999 },
];

export function offerDiscount(offer: Offer | undefined, total: number): number {
  if (!offer || (offer.minOrder && total < offer.minOrder)) return 0;
  const raw = offer.type === "percent" ? (total * offer.value) / 100 : offer.value;
  return Math.round(Math.min(raw, offer.maxDiscount ?? raw, total));
}

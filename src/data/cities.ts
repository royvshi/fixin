import type { City } from "@/types";

export const cities: City[] = [
  { slug: "delhi-ncr", name: "Delhi NCR" },
  { slug: "mumbai", name: "Mumbai" },
  { slug: "bengaluru", name: "Bengaluru" },
  { slug: "hyderabad", name: "Hyderabad" },
  { slug: "pune", name: "Pune" },
  { slug: "chennai", name: "Chennai" },
];

export const DEFAULT_CITY = "delhi-ncr";
export const cityBySlug = (slug: string) => cities.find((c) => c.slug === slug);

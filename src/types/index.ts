export interface City {
  slug: string;
  name: string;
}

export interface Tier {
  id: string;
  name: string;
  badge?: string;
  brands: string[];
  description: string;
  startingAt: number;
  image: string;
}

export interface Section {
  id: string;
  title: string;
  image: string;
  badge?: string;
  promo?: { image: string; title: string; subtitle: string };
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  /** e.g. "Salon {tier} for Women" – used when a tier is selected */
  tierName?: string;
  verticalId: string;
  image: string;
  subtitle: string;
  rating: number;
  bookings: number;
  earliest: string;
  tiers?: Tier[];
  sections: Section[];
}

export interface Variant {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  duration: number;
  rating: number;
  reviews: number;
  image: string;
}

export interface PackageOption {
  id: string;
  name: string;
  price: number;
  mrp: number;
  duration: number;
  selected: boolean;
  variants?: { id: string; name: string; delta: number }[];
}

export interface PackageGroup {
  id: string;
  name: string;
  items: PackageOption[];
}

/** optionId -> chosen variant id ("" when the option has no variants) */
export type PackageConfig = Record<string, string>;

export interface Service {
  id: string;
  categoryId: string;
  sectionId: string;
  title: string;
  tag?: string;
  rating: number;
  reviews: number;
  price: number;
  originalPrice?: number;
  duration: number;
  bullets: string[];
  image: string;
  variants?: Variant[];
  packageGroups?: PackageGroup[];
}

export interface CartItem {
  key: string;
  serviceId: string;
  variantId?: string;
  packageConfig?: PackageConfig;
  name: string;
  qty: number;
  price: number;
  originalPrice?: number;
  duration: number;
  categoryId: string;
}

export interface Review {
  id: string;
  name: string;
  date: string;
  rating: number;
  text: string;
  area: string;
  frequent: boolean;
}

export interface Offer {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  type: "percent" | "flat";
  value: number;
  maxDiscount?: number;
  minOrder?: number;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  cta: string;
  image: string;
  bg: string;
  categorySlug: string;
  dark?: boolean;
}

export interface Address {
  id: string;
  short: string;
  full: string;
  label?: string;
  flat?: string;
  landmark?: string;
}

export interface HomeTile {
  id: string;
  label: string;
  image: string;
  tag?: string;
  badge?: string;
  tagTone?: "red" | "green";
  group: string;
  categorySlugs: string[];
}

export interface Vertical {
  slug: string;
  name: string;
  icon: string;
  headline: string;
  hero: { title: string; subtitle: string; image: string; bg: string; categorySlug: string };
  categorySlugs: string[];
  storyTitle: string;
}

export interface Booking {
  id: string;
  createdAt: string;
  items: CartItem[];
  address: Address;
  slot: { date: string; time: string };
  payment: string;
  total: number;
  phone: string;
  status: "Confirmed" | "Cancelled";
}

export interface User {
  name: string;
  phone: string;
  countryCode: string;
}

/**
 * Mock API layer. Every function is async with a fake 300–600 ms delay so
 * loading skeletons are visible. To move to Supabase later, re-implement the
 * bodies of these functions only – the UI never touches /src/data directly
 * for anything asynchronous.
 */
import { locationSuggestions } from "@/data/addresses";
import { curations, noteworthy, promoBanners, spotlightBanners, wideBanners } from "@/data/banners";
import { categories, categoryBySlug, homeTiles } from "@/data/categories";
import { offers } from "@/data/offers";
import { reviews } from "@/data/reviews";
import { mostBookedIds, serviceById, services, servicesByCategory } from "@/data/services";
import { trendingSearches } from "@/data/trendingSearches";
import { verticalBySlug } from "@/data/verticals";
import type { Address, Category, Review, Service } from "@/types";
import { sleep } from "./utils";

const delay = () => sleep(300 + Math.random() * 300);

/** Fuse.js is loaded on first search so it stays out of the initial bundle. */
let searchIndex: Promise<{ search: (q: string) => { services: Service[]; categories: Category[] } }> | null = null;
function getSearchIndex() {
  searchIndex ??= import("fuse.js").then(({ default: Fuse }) => {
    const docs = services.map((s) => ({ id: s.id, title: s.title, category: categories.find((c) => c.id === s.categoryId)?.name ?? "", bullets: s.bullets.join(" ") }));
    const fuse = new Fuse(docs, {
      keys: [
        { name: "title", weight: 3 },
        { name: "category", weight: 1.5 },
        { name: "bullets", weight: 0.5 },
      ],
      threshold: 0.36,
      ignoreLocation: true,
    });
    const catFuse = new Fuse(categories, { keys: ["name", "subtitle"], threshold: 0.4, ignoreLocation: true });
    return {
      search: (q: string) => ({
        services: fuse.search(q, { limit: 14 }).map((r) => serviceById(r.item.id)!),
        categories: catFuse.search(q, { limit: 3 }).map((r) => r.item),
      }),
    };
  });
  return searchIndex;
}

export interface SearchResult {
  keywords: string[];
  categories: Category[];
  services: Service[];
}

export const api = {
  async getHome() {
    await delay();
    const rail = (slug: string) => ({ category: categoryBySlug(slug)!, services: servicesByCategory(slug).slice(0, 10) });
    return {
      tiles: homeTiles,
      promoBanners,
      spotlightBanners,
      wideBanners,
      noteworthy,
      curations,
      mostBooked: mostBookedIds.map((id) => serviceById(id)).filter(Boolean) as Service[],
      rails: {
        cleaning: rail("home-cleaning"),
        salonWomen: rail("salon-women"),
        spaWomen: rail("spa-women"),
        appliance: rail("appliance-repair"),
        repairs: { category: categoryBySlug("electrician")!, services: [...servicesByCategory("electrician").slice(0, 4), ...servicesByCategory("plumber").slice(0, 3), ...servicesByCategory("carpenter").slice(0, 3)] },
        massageMen: rail("massage-men"),
        salonMen: rail("salon-men"),
      },
    };
  },

  async getVertical(slug: string) {
    await delay();
    const vertical = verticalBySlug(slug);
    if (!vertical) return null;
    const cats = vertical.categorySlugs.map((s) => categoryBySlug(s)!).filter(Boolean);
    return {
      vertical,
      categories: cats,
      rails: cats.map((c) => ({ category: c, services: servicesByCategory(c.id).slice(0, 10) })),
      stories: curations.filter((c) => vertical.categorySlugs.includes(c.slug)),
    };
  },

  async getCategory(slug: string) {
    await delay();
    const category = categoryBySlug(slug);
    if (!category) return null;
    return { category, services: servicesByCategory(category.id), offers };
  },

  async getService(id: string) {
    await delay();
    const service = serviceById(id);
    if (!service) return null;
    const related = servicesByCategory(service.categoryId).filter((s) => s.id !== id && !s.variants && !s.packageGroups).slice(0, 8);
    return { service, related };
  },

  async getReviews(serviceId: string): Promise<Review[]> {
    await delay();
    const seed = serviceId.length;
    return reviews.map((_, i) => reviews[(i + seed) % reviews.length]);
  },

  async getOffers() {
    await delay();
    return offers;
  },

  async getTrending() {
    return trendingSearches;
  },

  async search(query: string): Promise<SearchResult> {
    await sleep(150);
    const q = query.trim();
    if (!q) return { keywords: [], categories: [], services: [] };
    const { services: found, categories: cats } = (await getSearchIndex()).search(q);
    const keywords = Array.from(new Set([...cats.map((c) => c.name), ...found.map((s) => s.title)])).slice(0, 5);
    return { keywords, categories: cats, services: found };
  },

  async suggestLocations(query: string): Promise<Address[]> {
    await sleep(200);
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return locationSuggestions.filter((a) => `${a.short} ${a.full}`.toLowerCase().includes(q)).slice(0, 7);
  },

  /** Reverse-geocode stub: returns the nearest mock address. */
  async reverseGeocode(lat: number, lng: number): Promise<Address> {
    await delay();
    const i = Math.abs(Math.round(lat * 10 + lng * 10)) % locationSuggestions.length;
    return locationSuggestions[i];
  },

  async verifyOtp(code: string) {
    await sleep(500);
    return code === MOCK_OTP;
  },

  async pay() {
    await sleep(1500);
    return { ok: true };
  },
};

export const MOCK_OTP = "1234";

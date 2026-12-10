import type { Banner } from "@/types";
import { IMG } from "./images";

export const promoBanners: Banner[] = [
  { id: "p1", title: "Deep clean with foam-jet AC service", subtitle: "AC service starting at ₹499", cta: "Book now", image: IMG.ac[0], bg: "#1D2B3A", dark: true, categorySlug: "ac-repair" },
  { id: "p2", title: "Glow up before the wedding season", subtitle: "Flat 20% off on salon packages", cta: "Explore", image: IMG.salon[3], bg: "#F7E3EA", categorySlug: "salon-women" },
  { id: "p3", title: "Help at your door in 25 minutes", subtitle: "InstaHelp from ₹149 an hour", cta: "Try now", image: IMG.help[1], bg: "#DFF1E6", categorySlug: "instahelp" },
  { id: "p4", title: "Hotel-like bathrooms at home", subtitle: "Intense cleaning from ₹519", cta: "Book now", image: IMG.cleaning[3], bg: "#DDEFF5", categorySlug: "home-cleaning" },
  { id: "p5", title: "Water purifier that needs no service", subtitle: "Native M1 at ₹13,499", cta: "Buy now", image: IMG.smart[2], bg: "#2A2140", dark: true, categorySlug: "water-purifier" },
];

export const spotlightBanners: Banner[] = [
  { id: "s1", title: "Massage for men", subtitle: "Unwind with expert therapists", cta: "Book now", image: IMG.spa[4], bg: "#EFE6DA", categorySlug: "massage-men" },
  { id: "s2", title: "Pest-free for 3 months", subtitle: "Odourless cockroach control", cta: "Know more", image: IMG.pest[1], bg: "#E3EFE1", categorySlug: "pest-control" },
  { id: "s3", title: "Smart locks, installed free", subtitle: "7 ways to unlock your door", cta: "Explore", image: IMG.smart[1], bg: "#E5E8F4", categorySlug: "smart-lock" },
  { id: "s4", title: "Walls that wow", subtitle: "Panels installed in a day", cta: "See designs", image: IMG.interior[1], bg: "#F2E8E1", categorySlug: "wall-panels" },
  { id: "s5", title: "Sofa spa day", subtitle: "Shampoo & vacuum from ₹499", cta: "Book now", image: IMG.cleaning[5], bg: "#E8EDF0", categorySlug: "home-cleaning" },
  { id: "s6", title: "Korean glass-skin facial", subtitle: "A 12-step K-beauty ritual", cta: "Try it", image: IMG.salon[5], bg: "#F8E9E4", categorySlug: "salon-women" },
];

export const wideBanners: Record<string, Banner> = {
  clean: { id: "w1", title: "For a deeper clean", subtitle: "Full home deep cleaning by trained teams", cta: "Book now", image: IMG.cleaning[2], bg: "#12333B", dark: true, categorySlug: "home-cleaning" },
  care: { id: "w2", title: "Curated for your self-care", subtitle: "Spa therapies that melt the week away", cta: "Explore spa", image: IMG.spa[1], bg: "#3A2A3D", dark: true, categorySlug: "spa-women" },
  upgrade: { id: "w3", title: "Signature home upgrades", subtitle: "Painting, panels and waterproofing", cta: "Get a quote", image: IMG.paint[2], bg: "#2D2A26", dark: true, categorySlug: "painting" },
};

export const noteworthy = [
  { label: "InstaHelp", image: IMG.help[2], slug: "instahelp", isNew: true },
  { label: "Native Smart Lock", image: IMG.smart[1], slug: "smart-lock", isNew: true },
  { label: "Wall Panels", image: IMG.interior[2], slug: "wall-panels", isNew: false },
  { label: "Native Water Purifier", image: IMG.smart[2], slug: "water-purifier", isNew: false },
  { label: "Hair Studio for Women", image: IMG.hair[0], slug: "hair-studio-women", isNew: true },
  { label: "Spa for Women", image: IMG.spa[0], slug: "spa-women", isNew: false },
  { label: "Pest Control", image: IMG.pest[2], slug: "pest-control", isNew: false },
  { label: "Makeup & Styling", image: IMG.makeup[0], slug: "makeup-styling", isNew: false },
  { label: "Native Air Conditioner", image: IMG.smart[3], slug: "native-ac", isNew: true },
];

export const curations = [
  { title: "The 10-minute bathroom glow-up", image: IMG.cleaning[6], slug: "home-cleaning" },
  { title: "Bridal skin prep, week by week", image: IMG.salon[2], slug: "salon-women" },
  { title: "Why foam-jet beats a regular AC wash", image: IMG.ac[2], slug: "ac-repair" },
  { title: "A barber's guide to beard shapes", image: IMG.men[1], slug: "salon-men" },
  { title: "Massage that fixes desk shoulders", image: IMG.spa[3], slug: "massage-men" },
  { title: "One wall, a whole new room", image: IMG.interior[3], slug: "wall-panels" },
  { title: "Keyless living, explained", image: IMG.smart[0], slug: "smart-lock" },
];

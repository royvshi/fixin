import type { Vertical } from "@/types";
import { IMG } from "./images";

export const verticals: Vertical[] = [
  {
    slug: "househelp",
    name: "Househelp",
    icon: "Sparkle",
    headline: "Trusted help for everyday chores",
    hero: { title: "Help at your door in 25 minutes", subtitle: "Verified helpers, booked by the hour", image: IMG.help[1], bg: "#E8F3EC", categorySlug: "instahelp" },
    categorySlugs: ["instahelp", "home-cleaning", "pest-control"],
    storyTitle: "Chores, sorted",
  },
  {
    slug: "beauty",
    name: "Beauty",
    icon: "Flower2",
    headline: "Salon & spa at home",
    hero: { title: "Salon-quality care, at home", subtitle: "Top-rated beauticians and therapists", image: IMG.salon[0], bg: "#F7E9EE", categorySlug: "salon-women" },
    categorySlugs: ["salon-women", "salon-men", "hair-studio-women", "spa-women", "massage-men", "makeup-styling"],
    storyTitle: "Finest grooming rituals",
  },
  {
    slug: "native",
    name: "Native",
    icon: "Cpu",
    headline: "Smart products for your home",
    hero: { title: "Smart products, zero hassle", subtitle: "Free installation and long warranties", image: IMG.smart[0], bg: "#E9EEF7", categorySlug: "water-purifier" },
    categorySlugs: ["water-purifier", "smart-lock", "native-ac"],
    storyTitle: "Designed for Indian homes",
  },
  {
    slug: "cleaning",
    name: "Cleaning",
    icon: "SprayCan",
    headline: "Cleaning & pest control",
    hero: { title: "For a deeper clean", subtitle: "Machine-led cleaning by trained teams", image: IMG.cleaning[3], bg: "#E6F2F5", categorySlug: "home-cleaning" },
    categorySlugs: ["home-cleaning", "pest-control", "instahelp"],
    storyTitle: "Sparkling spaces",
  },
  {
    slug: "repairs",
    name: "Repairs",
    icon: "Wrench",
    headline: "Repairs, installation & upgrades",
    hero: { title: "Fixed right, the first time", subtitle: "Warranty on every repair job", image: IMG.ac[0], bg: "#F5EEE4", categorySlug: "ac-repair" },
    categorySlugs: ["ac-repair", "appliance-repair", "electrician", "plumber", "carpenter", "painting", "wall-panels"],
    storyTitle: "Home upgrades we love",
  },
];

export const verticalBySlug = (slug: string) => verticals.find((v) => v.slug === slug);

import type { Category, HomeTile, Section } from "@/types";
import { IMG, pick } from "./images";

type SecDef = [id: string, title: string, badge?: string, promoTitle?: string, promoSub?: string];

function cat(
  slug: string,
  name: string,
  verticalId: string,
  pool: string[],
  subtitle: string,
  rating: number,
  bookings: number,
  earliest: string,
  secs: SecDef[],
  extra: Partial<Category> = {}
): Category {
  const sections: Section[] = secs.map(([id, title, badge, promoTitle, promoSub], i) => ({
    id,
    title,
    badge,
    image: pick(pool, i + 1),
    promo: promoTitle ? { title: promoTitle, subtitle: promoSub ?? "", image: pick(pool, i + 3) } : undefined,
  }));
  return { id: slug, slug, name, verticalId, image: pool[0], subtitle, rating, bookings, earliest, sections, ...extra };
}

export const categories: Category[] = [
  cat("instahelp", "InstaHelp", "househelp", IMG.help, "Trusted help at your door in minutes", 4.78, 2_400_000, "In 25 mins", [
    ["hourly", "Hourly help", undefined, "Help in 25 minutes", "Verified helpers, booked by the hour"],
    ["chores", "Daily chores"],
  ]),
  cat(
    "salon-women",
    "Salon for Women",
    "beauty",
    IMG.salon,
    "Pamper yourself at home",
    4.85,
    19_400_000,
    "Wed, 7:00 AM",
    [
      ["wedding", "Wedding essentials", undefined, "Shaadi-ready glow", "Curated rituals for the big day"],
      ["packages", "Super saver packages", "20% OFF", "Build your own package", "Save more when you bundle"],
      ["waxing", "Waxing & threading"],
      ["derma", "Derma facials", undefined, "Clinically inspired facials", "Dermatologist-recommended actives"],
      ["korean", "Korean rituals"],
      ["signature", "Signature facial"],
      ["pedi", "Pedicure & manicure"],
      ["bleach", "Bleach & detan"],
    ],
    {
      tierName: "Salon {tier} for Women",
      tiers: [
        {
          id: "luxe",
          name: "Luxe",
          badge: "Top rated pros",
          brands: ["Dermalogica", "Rica", "O3+"],
          description: "Premium experience with our highest-rated beauticians",
          startingAt: 1099,
          image: IMG.salon[2],
        },
        {
          id: "prime",
          name: "Prime",
          brands: ["Sara", "Honey wax", "VLCC"],
          description: "Everyday grooming with skilled, trained professionals",
          startingAt: 799,
          image: IMG.salon[3],
        },
      ],
    }
  ),
  cat("spa-women", "Spa for Women", "beauty", IMG.spa, "Refresh. Rewind. Rejuvenate.", 4.82, 3_100_000, "Today, 4:30 PM", [
    ["stress", "Stress relief", undefined, "Melt the stress away", "Therapists trained for 200+ hours"],
    ["pain", "Pain relief"],
    ["scrub", "Skin care scrubs"],
    ["addon", "Add-ons"],
  ]),
  cat("hair-studio-women", "Hair Studio for Women", "beauty", IMG.hair, "Salon-finish hair at home", 4.8, 1_200_000, "Tomorrow, 9:00 AM", [
    ["cut", "Haircut & styling"],
    ["colour", "Hair colour", undefined, "Colour that lasts", "Ammonia-free professional shades"],
    ["treatment", "Hair treatments"],
  ]),
  cat("makeup-styling", "Makeup, Saree & Styling", "beauty", IMG.makeup, "Occasion-ready in an hour", 4.79, 640_000, "Tomorrow, 8:00 AM", [
    ["makeup", "Makeup", undefined, "Flawless for every occasion", "HD & airbrush artists"],
    ["saree", "Saree & lehenga draping"],
    ["hairstyle", "Hairstyling"],
  ]),
  cat("salon-men", "Salon for Men", "beauty", IMG.men, "Grooming essentials", 4.83, 8_600_000, "Today, 2:00 PM", [
    ["haircut", "Haircut & beard"],
    ["packages", "Packages", "SAVE 15%", "Grooming bundles", "Haircut, beard and more in one visit"],
    ["facial", "Facial & cleanup"],
    ["colour", "Hair colour"],
    ["massage", "Massage"],
  ]),
  cat("massage-men", "Massage for Men", "beauty", IMG.spa.slice().reverse(), "Curated massages by top therapists", 4.81, 2_700_000, "Today, 5:00 PM", [
    ["pain", "Pain relief", undefined, "Undo the desk-job damage", "Deep pressure, targeted relief"],
    ["stress", "Stress relief"],
    ["sports", "Post workout"],
  ]),
  cat("home-cleaning", "Home Cleaning", "cleaning", IMG.cleaning, "For a clean & fresh home", 4.8, 6_900_000, "Today, 3:00 PM", [
    ["bathroom", "Bathroom cleaning", undefined, "Hotel-like bathrooms", "Machine scrubbing, stain removal"],
    ["kitchen", "Kitchen cleaning"],
    ["fullhome", "Full home cleaning", "POPULAR"],
    ["sofa", "Sofa & carpet"],
  ]),
  cat("pest-control", "Pest Control", "cleaning", IMG.pest, "Odourless, safe & effective", 4.77, 1_900_000, "Tomorrow, 10:00 AM", [
    ["cockroach", "Cockroach & ant", undefined, "Pest-free for 3 months", "Odourless gel-based treatment"],
    ["bedbug", "Bed bugs"],
    ["termite", "Termite"],
    ["mosquito", "Mosquito"],
  ]),
  cat("wall-panels", "Wall Panels", "repairs", IMG.interior, "Instant wall makeovers", 4.74, 85_000, "Fri, 11:00 AM", [
    ["panels", "Wall panels", undefined, "Makeover in a day", "No dust, no mess"],
    ["wallpaper", "Wallpaper & decals"],
  ]),
  cat("painting", "Painting & Upgrade", "repairs", IMG.paint, "Signature home upgrades", 4.76, 310_000, "Thu, 10:00 AM", [
    ["full", "Full home painting", undefined, "Dust-free painting", "On-time delivery with supervision"],
    ["room", "Few rooms & walls"],
    ["water", "Waterproofing"],
  ]),
  cat("ac-repair", "AC Repair & Service", "repairs", IMG.ac, "Stay cool all year", 4.79, 5_200_000, "Today, 1:30 PM", [
    ["service", "Service", undefined, "Foam-jet technology", "2x deeper cleaning, faster cooling"],
    ["repair", "Repair & gas refill"],
    ["install", "Installation"],
  ]),
  cat("appliance-repair", "Appliance Repair", "repairs", IMG.appliance, "Servicing, repair & installation", 4.75, 4_100_000, "Today, 2:30 PM", [
    ["washing", "Washing machine"],
    ["fridge", "Refrigerator"],
    ["microwave", "Microwave"],
    ["tv", "Television", undefined, "Fixed price repairs", "Genuine spares with warranty"],
    ["geyser", "Geyser"],
  ]),
  cat("electrician", "Electrician", "repairs", IMG.electric, "Quick fixes by verified experts", 4.8, 3_800_000, "In 60 mins", [
    ["switch", "Switch & socket"],
    ["fan", "Fan"],
    ["light", "Lights", undefined, "Light up your home", "Festive & decorative lighting"],
    ["wiring", "MCB & wiring"],
  ]),
  cat("plumber", "Plumber", "repairs", IMG.plumb, "Leak-proof, fuss-free plumbing", 4.78, 2_900_000, "In 60 mins", [
    ["tap", "Tap & mixer"],
    ["toilet", "Toilet"],
    ["basin", "Bath & basin"],
    ["tank", "Drains & water tank"],
  ]),
  cat("carpenter", "Carpenter", "repairs", IMG.carp, "Repairs, assembly & installation", 4.77, 2_100_000, "Today, 4:00 PM", [
    ["door", "Door & lock"],
    ["furniture", "Furniture assembly"],
    ["drill", "Drill & hang"],
  ]),
  cat("water-purifier", "Native Water Purifier", "native", [IMG.smart[2], ...IMG.smart], "No service for 2 years", 4.84, 420_000, "Tomorrow, 11:00 AM", [
    ["buy", "Buy a purifier", undefined, "10-stage purification", "Needs no service for 2 years"],
    ["care", "Service & filters"],
  ]),
  cat("smart-lock", "Native Smart Lock", "native", [IMG.smart[1], ...IMG.smart], "Keyless living, installed free", 4.82, 150_000, "Tomorrow, 12:00 PM", [
    ["buy", "Buy a smart lock", undefined, "7 ways to unlock", "Camera, fingerprint, app & more"],
    ["install", "Installation"],
  ]),
  cat("native-ac", "Native Air Conditioner", "native", [IMG.smart[3], ...IMG.ac], "Self-cleaning smart ACs", 4.8, 38_000, "Sat, 10:00 AM", [
    ["buy", "Buy an AC", undefined, "Cools in 10 minutes", "5-star inverter with free installation"],
    ["care", "Care plans"],
  ]),
];

export const categoryBySlug = (slug: string) => categories.find((c) => c.slug === slug);

export const categoryDisplayName = (c: Category, tierId?: string | null) => {
  const tier = c.tiers?.find((t) => t.id === tierId);
  return tier && c.tierName ? c.tierName.replace("{tier}", tier.name) : c.name;
};

export const homeTiles: HomeTile[] = [
  { id: "instahelp", label: "InstaHelp", image: IMG.help[0], badge: "Price drop", tag: "25 mins", tagTone: "green", group: "main", categorySlugs: ["instahelp"] },
  { id: "women", label: "Women's Salon & Spa", image: IMG.salon[2], group: "main", categorySlugs: ["salon-women", "spa-women", "hair-studio-women", "makeup-styling"] },
  { id: "men", label: "Men's Salon & Massage", image: IMG.men[0], group: "main", categorySlugs: ["salon-men", "massage-men"] },
  { id: "cleaning", label: "Cleaning & Pest Control", image: IMG.cleaning[0], group: "main", categorySlugs: ["home-cleaning", "pest-control"] },
  { id: "panels", label: "Wall Panels", image: IMG.interior[0], group: "main", categorySlugs: ["wall-panels"] },
  { id: "painting", label: "Painting & Upgrade", image: IMG.paint[0], group: "main", categorySlugs: ["painting"] },
  { id: "ac", label: "AC & Appliance Repair", image: IMG.ac[0], group: "main", categorySlugs: ["ac-repair", "appliance-repair"] },
  { id: "epc", label: "Electrician, Plumber & Carpenter", image: IMG.carp[0], tag: "60 mins", tagTone: "green", group: "main", categorySlugs: ["electrician", "plumber", "carpenter"] },
  { id: "purifier", label: "Water Purifier", image: IMG.smart[2], group: "smart", categorySlugs: ["water-purifier"] },
  { id: "lock", label: "Smart Lock", image: IMG.smart[1], group: "smart", categorySlugs: ["smart-lock"] },
  { id: "nativeac", label: "Air Conditioner", image: IMG.smart[3], tag: "New", tagTone: "red", group: "smart", categorySlugs: ["native-ac"] },
];

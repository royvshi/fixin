import type { PackageConfig, PackageGroup, Service, Variant } from "@/types";
import { categories } from "./categories";
import { IMG, pick } from "./images";

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const POOLS: Record<string, string[]> = {
  instahelp: IMG.help,
  "salon-women": IMG.salon,
  "spa-women": IMG.spa,
  "hair-studio-women": IMG.hair,
  "makeup-styling": IMG.makeup,
  "salon-men": IMG.men,
  "massage-men": IMG.spa,
  "home-cleaning": IMG.cleaning,
  "pest-control": IMG.pest,
  "wall-panels": IMG.interior,
  painting: IMG.paint,
  "ac-repair": IMG.ac,
  "appliance-repair": IMG.appliance,
  electrician: IMG.electric,
  plumber: IMG.plumb,
  carpenter: IMG.carp,
  "water-purifier": IMG.smart,
  "smart-lock": IMG.smart,
  "native-ac": IMG.ac,
};

let n = 0;
type Opts = Partial<Pick<Service, "tag" | "originalPrice" | "variants" | "packageGroups">>;

function svc(categoryId: string, sectionId: string, title: string, price: number, duration: number, bullets: string[], o: Opts = {}): Service {
  n += 1;
  const service: Service = {
    id: `${categoryId}--${slugify(title)}`,
    categoryId,
    sectionId,
    title,
    price,
    duration,
    bullets,
    rating: +(4.62 + ((n * 7) % 28) / 100).toFixed(2),
    reviews: 900 + ((n * 7919) % 180_000),
    image: pick(POOLS[categoryId] ?? IMG.interior, n),
    originalPrice: o.originalPrice ?? (n % 3 === 0 ? Math.round((price * 1.2) / 10) * 10 - 1 : undefined),
    ...o,
  };
  if (service.variants) {
    service.variants = service.variants.map((v, i) => ({ ...v, image: pick(POOLS[categoryId] ?? IMG.interior, n + i + 1) }));
    service.price = Math.min(...service.variants.map((v) => v.price));
  }
  if (service.packageGroups) {
    const t = packageTotals(service.packageGroups, defaultPackageConfig(service.packageGroups));
    service.price = t.price;
    service.originalPrice = t.mrp;
    service.duration = t.duration;
  }
  return service;
}

/** [name, price, minutes, originalPrice?] */
const vs = (...rows: [string, number, number, number?][]): Variant[] =>
  rows.map(([name, price, duration, originalPrice], i) => ({
    id: slugify(name),
    name,
    price,
    duration,
    originalPrice,
    rating: +(4.7 + ((i * 3) % 20) / 100).toFixed(2),
    reviews: 1200 + i * 8431,
    image: "",
  }));

// ---------- packages ----------
const WAX = [
  { id: "honey", name: "Honey wax", delta: 0 },
  { id: "choco", name: "Chocolate roll-on", delta: 120 },
  { id: "rica", name: "Rica white chocolate", delta: 220 },
];

/** [id, name, package price, individual price, minutes, hasWaxVariants?] */
type PRow = [string, string, number, number, number, boolean?];
const grp = (id: string, name: string, rows: PRow[], selected: string[]): PackageGroup => ({
  id,
  name,
  items: rows.map(([oid, oname, price, mrp, duration, wax]) => ({
    id: oid,
    name: oname,
    price,
    mrp,
    duration,
    selected: selected.includes(oid),
    variants: wax ? WAX : undefined,
  })),
});

const womenPackage = (selected: string[]): PackageGroup[] => [
  grp("waxing", "Waxing", [
    ["arms", "Full arms (including underarms)", 399, 499, 30, true],
    ["legs", "Full legs", 449, 549, 35, true],
    ["bikini", "Bikini wax", 849, 949, 30, true],
  ], selected),
  grp("facial", "Facial & cleanup", [
    ["cleanup", "Fruit cleanup", 549, 699, 45],
    ["signature", "Signature glow facial", 999, 1299, 70],
    ["korean", "Korean glass-skin facial", 1399, 1699, 80],
  ], selected),
  grp("manipedi", "Manicure & pedicure", [
    ["mani", "Classic manicure", 399, 499, 40],
    ["pedi", "Spa pedicure", 649, 799, 55],
  ], selected),
  grp("hair", "Hair care", [
    ["oil", "Head massage (20 mins)", 249, 299, 20],
    ["hairspa", "Hair spa", 849, 999, 50],
  ], selected),
  grp("threading", "Facial hair removal", [
    ["eyebrow", "Eyebrow threading", 49, 59, 5],
    ["upperlip", "Upper lip threading", 39, 49, 5],
    ["fullface", "Full face threading", 169, 199, 20],
  ], selected),
];

const menPackage = (selected: string[]): PackageGroup[] => [
  grp("hair", "Haircut & beard", [
    ["cut", "Haircut", 219, 259, 30],
    ["beard", "Beard trim & styling", 119, 149, 20],
    ["colour", "Hair colour application", 249, 299, 30],
  ], selected),
  grp("face", "Face care", [
    ["detan", "Detan cleanup", 379, 449, 30],
    ["facial", "Charcoal facial", 679, 799, 45],
  ], selected),
  grp("massage", "Massage", [
    ["head", "Head massage (20 mins)", 209, 249, 20],
    ["neck", "Neck & shoulder massage", 289, 349, 25],
  ], selected),
];

export function defaultPackageConfig(groups: PackageGroup[]): PackageConfig {
  const cfg: PackageConfig = {};
  groups.forEach((g) => g.items.forEach((o) => o.selected && (cfg[o.id] = o.variants?.[0].id ?? "")));
  return cfg;
}

export function packageTotals(groups: PackageGroup[], cfg: PackageConfig) {
  let price = 0, mrp = 0, duration = 0, count = 0;
  const lines: { group: string; names: string[] }[] = [];
  groups.forEach((g) => {
    const names: string[] = [];
    g.items.forEach((o) => {
      if (!(o.id in cfg)) return;
      const delta = o.variants?.find((v) => v.id === cfg[o.id])?.delta ?? 0;
      price += o.price + delta;
      mrp += o.mrp + delta;
      duration += o.duration;
      count += 1;
      names.push(o.name);
    });
    if (names.length) lines.push({ group: g.name, names });
  });
  return { price, mrp, duration, count, lines, saving: mrp - price };
}

const waxV = (base: number, mins: number) =>
  vs(["Honey wax", base, mins], ["Chocolate roll-on", base + 200, mins, base + 300], ["Rica white chocolate", base + 400, mins + 5, base + 520]);
const mins3 = (base: number) => vs(["60 mins", base, 60], ["90 mins", Math.round(base * 1.4), 90, Math.round(base * 1.55)], ["120 mins", Math.round(base * 1.8), 120]);

export const services: Service[] = [
  // ---------------- InstaHelp ----------------
  svc("instahelp", "hourly", "InstaHelp – hourly househelp", 149, 60, ["Arrives in about 25 minutes", "Sweeping, mopping, utensils, dusting & more"], { tag: "25 MINS", variants: vs(["1 hour", 149, 60, 199], ["2 hours", 279, 120, 398], ["3 hours", 399, 180, 597]) }),
  svc("instahelp", "hourly", "Party clean-up helper", 349, 120, ["Post-party tidying, utensils and trash", "One helper for 2 hours"]),
  svc("instahelp", "chores", "Utensil cleaning", 99, 30, ["Up to one sink-load of utensils", "Helper brings no chemicals – uses yours"]),
  svc("instahelp", "chores", "Sweeping & mopping", 129, 45, ["Covers up to a 2 BHK home", "Includes balcony sweep"]),
  svc("instahelp", "chores", "Laundry & folding", 149, 45, ["Machine load, drying and folding", "Ironing not included"]),
  svc("instahelp", "chores", "Kitchen prep help", 179, 60, ["Chopping, kneading and counter clean-up", "Great before guests arrive"], { tag: "New" }),

  // ---------------- Salon for Women ----------------
  svc("salon-women", "wedding", "Bridal glow package", 0, 0, [], { tag: "PACKAGE", packageGroups: womenPackage(["arms", "legs", "korean", "mani", "pedi", "hairspa", "eyebrow", "upperlip"]) }),
  svc("salon-women", "wedding", "Pre-wedding radiance facial", 1299, 75, ["Brightening facial with a 10-step ritual", "Visible glow that lasts up to 2 weeks"], { tag: "FREEBIE INCLUDED", variants: vs(["Pearl brightening", 1299, 70], ["Gold radiance", 1499, 75, 1799], ["Diamond glow", 1899, 85, 2199]) }),
  svc("salon-women", "wedding", "Party-ready makeover", 2499, 90, ["Makeup, hairstyling and draping", "Premium long-wear products"]),
  svc("salon-women", "packages", "Make your own package", 0, 0, [], { tag: "PACKAGE", packageGroups: womenPackage(["arms", "legs", "cleanup", "eyebrow"]) }),
  svc("salon-women", "packages", "Wax & glow", 0, 0, [], { tag: "PACKAGE", packageGroups: womenPackage(["arms", "legs", "signature", "eyebrow", "upperlip"]) }),
  svc("salon-women", "packages", "Complete pamper", 0, 0, [], { tag: "PACKAGE", packageGroups: womenPackage(["arms", "legs", "bikini", "signature", "mani", "pedi", "oil", "fullface"]) }),
  svc("salon-women", "waxing", "Full arms, underarms & full legs wax", 599, 60, ["Smooth, tan-free skin for up to 4 weeks", "Single-use strips and spatulas"], { variants: waxV(599, 60) }),
  svc("salon-women", "waxing", "Full arms & underarms wax", 349, 30, ["Gentle on sensitive skin", "Post-wax soothing gel applied"], { variants: waxV(349, 30) }),
  svc("salon-women", "waxing", "Bikini wax", 949, 30, ["Premium peel-off wax for intimate areas", "Done by specially trained professionals"]),
  svc("salon-women", "waxing", "Eyebrow & upper lip threading", 99, 15, ["Precise shaping with cotton thread", "Aloe gel to calm the skin"]),
  svc("salon-women", "waxing", "Full face threading", 199, 20, ["Forehead, cheeks, chin and upper lip"]),
  svc("salon-women", "derma", "Derma hydra-boost facial", 1599, 75, ["Hyaluronic acid infusion for dry, dull skin", "Dermatologist-recommended actives"], { tag: "POST-CARE KIT INCLUDED", originalPrice: 1899 }),
  svc("salon-women", "derma", "Derma acne-control facial", 1449, 70, ["Salicylic acid cleanse for oily, acne-prone skin", "Reduces breakouts and blackheads"]),
  svc("salon-women", "derma", "Derma age-reverse facial", 1799, 80, ["Peptide and retinol ritual for firmer skin", "Includes face-lifting massage"]),
  svc("salon-women", "korean", "Korean glass-skin facial", 1699, 80, ["12-step K-beauty ritual with rice water", "Dewy, plump finish"], { tag: "New" }),
  svc("salon-women", "korean", "Korean glow cleanup", 899, 45, ["Double cleanse, exfoliate and sheet mask", "Great for a quick pick-me-up"]),
  svc("salon-women", "signature", "FixIn signature glow facial", 1299, 70, ["Our best-seller for an instant glow", "Suits all skin types"], { tag: "FREEBIE INCLUDED" }),
  svc("salon-women", "signature", "Fruit cleanup", 699, 45, ["Deep cleansing with fruit extracts", "Removes tan and dead skin"]),
  svc("salon-women", "pedi", "Spa pedicure", 799, 55, ["Soak, scrub, mask and massage", "Cuticle care and nail polish"], { variants: vs(["Classic pedicure", 599, 45], ["Spa pedicure", 799, 55, 949], ["Candle spa pedicure", 1099, 65, 1299]) }),
  svc("salon-women", "pedi", "Classic manicure", 499, 40, ["Nail shaping, cuticle care and massage", "Finished with polish of your choice"]),
  svc("salon-women", "pedi", "Gel nail polish", 799, 45, ["Chip-free shine for up to 2 weeks", "Hands or feet"]),
  svc("salon-women", "bleach", "Face & neck detan", 349, 20, ["Removes sun tan and evens skin tone"]),
  svc("salon-women", "bleach", "Full arms bleach", 399, 25, ["Lightens body hair with gentle oxy bleach"]),
  svc("salon-women", "bleach", "Full body detan", 1199, 60, ["Arms, legs, back and midriff", "Instant brightening"]),

  // ---------------- Spa for Women ----------------
  svc("spa-women", "stress", "Swedish stress relief massage", 1199, 60, ["Gentle to medium pressure for full-body relaxation", "Disposable sheets and aroma oils included"], { variants: mins3(1199) }),
  svc("spa-women", "stress", "Aromatherapy massage", 1399, 60, ["Essential-oil blend to calm the mind", "Improves sleep quality"], { variants: mins3(1399) }),
  svc("spa-women", "pain", "Deep tissue pain relief massage", 1499, 60, ["Firm pressure to release muscle knots", "Ideal for chronic stiffness"], { variants: mins3(1499) }),
  svc("spa-women", "pain", "Back & shoulder relief", 899, 45, ["Targeted relief for desk-job stiffness"]),
  svc("spa-women", "scrub", "Coffee body scrub", 1199, 50, ["Exfoliates and boosts circulation", "Leaves skin soft and tan-free"]),
  svc("spa-women", "scrub", "Body polishing", 1899, 75, ["Scrub, wrap and moisturising massage", "Even-toned, glowing skin"]),
  svc("spa-women", "addon", "Head champi", 299, 20, ["Warm-oil head massage"]),
  svc("spa-women", "addon", "Foot reflexology", 399, 30, ["Pressure-point therapy for tired feet"]),

  // ---------------- Hair Studio for Women ----------------
  svc("hair-studio-women", "cut", "Haircut for women", 499, 45, ["Consultation, cut and blow-dry setting", "By stylists with 5+ years of experience"], { variants: vs(["Trim (straight cut)", 499, 30], ["Layered / step cut", 799, 50, 949], ["Kids haircut", 399, 30]) }),
  svc("hair-studio-women", "cut", "Blow-dry & styling", 499, 40, ["In-curls, out-curls or straight"]),
  svc("hair-studio-women", "colour", "Root touch-up", 899, 60, ["Covers greys up to 2 inches", "Ammonia-free colour"]),
  svc("hair-studio-women", "colour", "Global hair colour", 2499, 120, ["Full-length colour in a shade of your choice", "Includes post-colour wash"]),
  svc("hair-studio-women", "treatment", "Hair spa", 999, 50, ["Deep-conditioning mask with steam", "Reduces frizz and dryness"]),
  svc("hair-studio-women", "treatment", "Keratin treatment", 4999, 180, ["Smooth, frizz-free hair for up to 4 months", "Formaldehyde-free formula"], { tag: "New" }),

  // ---------------- Makeup ----------------
  svc("makeup-styling", "makeup", "Party makeup", 2499, 75, ["Long-wear base with eye and lip look", "Lashes included"]),
  svc("makeup-styling", "makeup", "Bridal makeup", 9999, 150, ["Trial consultation on call", "Includes hairstyling and draping"], { variants: vs(["HD bridal makeup", 9999, 150, 11999], ["Airbrush bridal makeup", 13999, 165, 15999], ["Engagement makeup", 5999, 120]) }),
  svc("makeup-styling", "saree", "Saree draping", 499, 25, ["Any style – Gujarati, Bengali, classic nivi"]),
  svc("makeup-styling", "saree", "Lehenga draping", 699, 30, ["Dupatta setting with pins and pleats"]),
  svc("makeup-styling", "hairstyle", "Occasion hairstyling", 599, 40, ["Buns, braids, curls or sleek looks", "Accessories set by the stylist"]),

  // ---------------- Salon for Men ----------------
  svc("salon-men", "haircut", "Haircut for men", 259, 30, ["Cut and styled by a professional barber", "Sanitised tools, single-use cape"]),
  svc("salon-men", "haircut", "Beard trim & styling", 149, 20, ["Shaped with trimmer and razor line-up"]),
  svc("salon-men", "haircut", "Haircut + beard styling", 379, 50, ["Our most-booked combo"], { originalPrice: 408 }),
  svc("salon-men", "haircut", "Kids haircut", 219, 25, ["Patient barbers for little ones"]),
  svc("salon-men", "packages", "Grooming essentials", 0, 0, [], { tag: "PACKAGE", packageGroups: menPackage(["cut", "beard", "head"]) }),
  svc("salon-men", "packages", "Weekend reset", 0, 0, [], { tag: "PACKAGE", packageGroups: menPackage(["cut", "beard", "detan", "neck"]) }),
  svc("salon-men", "facial", "Detan cleanup", 449, 30, ["Removes tan, dirt and dead skin"]),
  svc("salon-men", "facial", "Charcoal facial", 799, 45, ["Deep pore cleansing for oily skin", "Includes relaxing face massage"]),
  svc("salon-men", "colour", "Hair colour", 299, 30, ["Even application, no stains", "Colour provided by the professional"], { variants: vs(["Garnier black naturals", 299, 30], ["L'Oréal Paris", 499, 35, 599], ["Beard colour", 199, 20]) }),
  svc("salon-men", "massage", "Head massage", 249, 20, ["Warm oil, firm strokes"]),
  svc("salon-men", "massage", "Neck & shoulder massage", 349, 25, ["Relief from stiffness and screen strain"]),

  // ---------------- Massage for Men ----------------
  svc("massage-men", "pain", "Deep tissue massage", 1299, 60, ["Strong pressure to release tight muscles", "Male therapists with 200+ hours of training"], { variants: mins3(1299) }),
  svc("massage-men", "pain", "Back relief massage", 799, 45, ["Focused work on upper and lower back"]),
  svc("massage-men", "pain", "Head, neck & shoulder massage", 599, 30, ["Quick relief you can book between meetings"]),
  svc("massage-men", "stress", "Swedish massage", 1099, 60, ["Light to medium pressure, long relaxing strokes"], { variants: mins3(1099) }),
  svc("massage-men", "sports", "Post-workout recovery", 1099, 60, ["Stretching plus sports massage", "Reduces soreness and fatigue"], { tag: "New" }),
  svc("massage-men", "sports", "Leg relief massage", 699, 40, ["For runners and long days on your feet"]),

  // ---------------- Home Cleaning ----------------
  svc("home-cleaning", "bathroom", "Intense bathroom cleaning", 519, 60, ["Machine scrubbing of floor and tiles", "Hard-water stain removal on fittings"], { variants: vs(["1 bathroom", 519, 60], ["2 bathrooms", 949, 120, 1038], ["3 bathrooms", 1349, 180, 1557]) }),
  svc("home-cleaning", "bathroom", "Classic bathroom cleaning", 449, 45, ["Manual scrubbing of floor, tiles and toilet"]),
  svc("home-cleaning", "kitchen", "Kitchen deep cleaning", 1499, 180, ["Degreasing of slab, tiles, cabinets and sink", "Exterior of appliances wiped"], { variants: vs(["Occupied kitchen", 1499, 180], ["Empty kitchen", 1299, 150], ["Kitchen with chimney", 1999, 210, 2198]) }),
  svc("home-cleaning", "kitchen", "Chimney cleaning", 599, 60, ["Filter and hood degreasing with steam"]),
  svc("home-cleaning", "fullhome", "Full home deep cleaning", 3499, 300, ["Floor, kitchen, bathrooms, windows and balcony", "Team of 2–4 professionals with machines"], { tag: "BESTSELLER", variants: vs(["1 BHK", 3499, 300, 3899], ["2 BHK", 4499, 360, 4999], ["3 BHK", 5499, 420, 6199]) }),
  svc("home-cleaning", "fullhome", "Move-in cleaning", 2999, 240, ["For empty homes before you shift in"]),
  svc("home-cleaning", "sofa", "Sofa cleaning", 499, 60, ["Dry vacuum, shampoo and wet vacuum", "Dries in 4–6 hours"], { variants: vs(["3 seats", 499, 60], ["5 seats", 749, 90, 849], ["7 seats", 999, 120, 1199]) }),
  svc("home-cleaning", "sofa", "Carpet cleaning", 499, 45, ["Shampooing for carpets up to 25 sq ft"]),
  svc("home-cleaning", "sofa", "Mattress cleaning", 599, 45, ["Dust-mite removal and stain treatment"]),

  // ---------------- Pest Control ----------------
  svc("pest-control", "cockroach", "Cockroach & ant control", 1099, 60, ["Odourless gel – no need to empty the kitchen", "Protection for 3 months"], { variants: vs(["1 BHK", 1099, 60], ["2 BHK", 1299, 75], ["3 BHK", 1499, 90, 1699]) }),
  svc("pest-control", "cockroach", "Kitchen-only cockroach control", 699, 30, ["Gel treatment for kitchen and one bathroom"]),
  svc("pest-control", "bedbug", "Bed bug control", 1599, 90, ["Two visits, 15 days apart", "Spray on beds, sofas and wardrobes"], { variants: vs(["1 BHK", 1599, 90], ["2 BHK", 1999, 120], ["3 BHK", 2499, 150, 2799]) }),
  svc("pest-control", "termite", "Termite control", 2999, 180, ["Drill-fill-seal treatment with 1 year warranty"]),
  svc("pest-control", "mosquito", "Mosquito control", 899, 45, ["Indoor spray and fogging of balconies"]),

  // ---------------- Wall Panels ----------------
  svc("wall-panels", "panels", "Fluted wall panel", 6999, 240, ["Moisture-resistant panels in 12 finishes", "Installed in a day, no dust"], { variants: vs(["Up to 40 sq ft", 6999, 240], ["Up to 80 sq ft", 12999, 360, 13998], ["Up to 120 sq ft", 17999, 480, 20997]) }),
  svc("wall-panels", "panels", "TV unit panelling", 8999, 300, ["Backlit panel wall with cable concealment"], { tag: "New" }),
  svc("wall-panels", "wallpaper", "Designer wallpaper", 3499, 180, ["Washable wallpaper for one wall", "200+ designs to choose from"]),
  svc("wall-panels", "wallpaper", "Wall decal installation", 999, 60, ["Bubble-free finish, removable later"]),

  // ---------------- Painting ----------------
  svc("painting", "full", "Full home painting consultation", 49, 45, ["On-site measurement with a laser tool", "Fixed quote, adjusted in your final bill"]),
  svc("painting", "room", "Single room painting", 4999, 480, ["Two coats of premium emulsion", "Furniture masking and post-paint clean-up"], { variants: vs(["Small room (up to 100 sq ft)", 4999, 480], ["Medium room", 6999, 600], ["Large room / hall", 9499, 720, 10499]) }),
  svc("painting", "room", "Accent wall", 2499, 240, ["Texture or solid colour on one wall"]),
  svc("painting", "water", "Terrace waterproofing", 4999, 480, ["Crack filling and 3-coat membrane", "5-year warranty"]),
  svc("painting", "water", "Bathroom waterproofing", 3499, 360, ["Seepage treatment without breaking tiles"]),

  // ---------------- AC ----------------
  svc("ac-repair", "service", "Foam-jet AC service", 599, 45, ["Foam and jet-spray cleaning of indoor unit", "Outdoor unit wash included"], { tag: "BESTSELLER", variants: vs(["1 AC", 599, 45], ["2 ACs", 1099, 90, 1198], ["3 ACs", 1499, 135, 1797]) }),
  svc("ac-repair", "service", "Power-saver AC service", 499, 40, ["Filter, coil and drain-tray cleaning"]),
  svc("ac-repair", "repair", "AC not cooling – check-up", 299, 30, ["Diagnosis fee adjusted in the repair quote", "30-day warranty on repairs"]),
  svc("ac-repair", "repair", "Gas refill & leak check", 2499, 90, ["Leak identification, fixing and full refill"]),
  svc("ac-repair", "repair", "AC water leakage or noise repair", 399, 45, ["Drain pipe unclogging and fan balancing"]),
  svc("ac-repair", "install", "Split AC installation", 1499, 120, ["Indoor and outdoor unit fitting with vacuuming"]),
  svc("ac-repair", "install", "AC uninstallation", 649, 60, ["Safe gas pump-down and dismantling"]),

  // ---------------- Appliance ----------------
  svc("appliance-repair", "washing", "Washing machine check-up", 199, 30, ["Visit and diagnosis – repair quoted on site", "Genuine spares with 180-day warranty"], { variants: vs(["Top load (fully automatic)", 199, 30], ["Front load", 249, 30], ["Semi-automatic", 179, 30]) }),
  svc("appliance-repair", "washing", "Washing machine installation", 399, 45, ["Inlet, outlet fitting and demo"]),
  svc("appliance-repair", "fridge", "Refrigerator check-up", 199, 30, ["Cooling, noise and leakage issues"], { variants: vs(["Single door", 199, 30], ["Double door", 249, 30], ["Side-by-side", 349, 40]) }),
  svc("appliance-repair", "microwave", "Microwave check-up", 249, 30, ["Not heating, sparking or buttons not working"]),
  svc("appliance-repair", "tv", "TV check-up", 299, 30, ["LED, LCD and smart TVs up to 65 inches"]),
  svc("appliance-repair", "tv", "TV wall mounting", 499, 45, ["Drilling, bracket fitting and cable dressing"]),
  svc("appliance-repair", "geyser", "Geyser check-up", 249, 30, ["Not heating, tripping or leaking"]),
  svc("appliance-repair", "geyser", "Geyser installation", 499, 60, ["Wall mounting with inlet and outlet connection"]),

  // ---------------- Electrician ----------------
  svc("electrician", "switch", "Switchboard installation", 149, 30, ["New board up to 8 modules"]),
  svc("electrician", "switch", "Switch or socket replacement", 69, 15, ["Price per piece, parts charged extra"]),
  svc("electrician", "fan", "Ceiling fan installation", 149, 30, ["Fitting, wiring and balance check"], { variants: vs(["Regular ceiling fan", 149, 30], ["Decorative / BLDC fan", 249, 45], ["Exhaust fan", 129, 30]) }),
  svc("electrician", "fan", "Fan regulator repair", 99, 20, ["Replacement of faulty regulator"]),
  svc("electrician", "light", "Bulb or tubelight installation", 79, 15, ["Holder, choke and starter checked"]),
  svc("electrician", "light", "Decorative light installation", 199, 40, ["Chandeliers, wall lights and string lights"], { tag: "New" }),
  svc("electrician", "wiring", "MCB or fuse replacement", 199, 30, ["Tripping diagnosis and replacement"]),
  svc("electrician", "wiring", "Doorbell installation", 129, 30, ["Wired or wireless doorbells"]),

  // ---------------- Plumber ----------------
  svc("plumber", "tap", "Tap repair", 129, 30, ["Fixes dripping and low-flow taps"]),
  svc("plumber", "tap", "Tap or mixer installation", 149, 30, ["Leak-proof fitting with thread seal"], { variants: vs(["Single tap", 149, 30], ["Hot & cold mixer", 349, 45], ["Shower set", 449, 60]) }),
  svc("plumber", "toilet", "Flush tank repair", 199, 40, ["Fixes continuous flow and weak flush"]),
  svc("plumber", "toilet", "Western toilet installation", 1099, 120, ["Floor or wall-mounted commodes"]),
  svc("plumber", "basin", "Wash basin installation", 449, 60, ["Includes waste pipe and bottle trap fitting"]),
  svc("plumber", "tank", "Drain blockage removal", 249, 45, ["Kitchen, basin and bathroom drains"]),
  svc("plumber", "tank", "Water tank cleaning", 699, 60, ["Sludge removal, scrub and UV disinfection"]),

  // ---------------- Carpenter ----------------
  svc("carpenter", "door", "Door lock installation", 249, 40, ["Mortise, cylindrical and rim locks"]),
  svc("carpenter", "door", "Door hinge repair", 199, 30, ["Fixes sagging, squeaky or jammed doors"]),
  svc("carpenter", "furniture", "Bed assembly", 499, 60, ["Assembly of flat-pack beds with storage"], { variants: vs(["Single bed", 499, 60], ["Queen / king bed", 699, 90], ["Bunk bed", 999, 120]) }),
  svc("carpenter", "furniture", "Wardrobe assembly", 799, 120, ["Up to 3-door wardrobes"]),
  svc("carpenter", "drill", "Drill & hang", 99, 15, ["Per item – frames, shelves, mirrors"]),
  svc("carpenter", "drill", "Curtain rod installation", 199, 30, ["Level-checked brackets for a perfect fall"]),

  // ---------------- Native ----------------
  svc("water-purifier", "buy", "Native M1 RO water purifier", 13499, 60, ["10-stage purification with mineral boost", "No service needed for 2 years"], { originalPrice: 17999 }),
  svc("water-purifier", "buy", "Native M2 smart purifier", 17499, 60, ["App-connected with live water-quality tracking", "Free installation"], { tag: "New", originalPrice: 22999 }),
  svc("water-purifier", "care", "Water purifier service", 399, 45, ["Full check-up and sanitisation, any brand"]),
  svc("water-purifier", "care", "Filter replacement", 1499, 45, ["Sediment, carbon and RO membrane check"]),
  svc("smart-lock", "buy", "Native Lock Pro", 14999, 90, ["Fingerprint, PIN, card, app and key access", "Free installation, 3-year warranty"], { originalPrice: 19999 }),
  svc("smart-lock", "buy", "Native Lock Ultra with camera", 19999, 90, ["Built-in doorbell camera and 2-way talk"], { tag: "New", originalPrice: 26999 }),
  svc("smart-lock", "install", "Smart lock installation", 599, 60, ["For locks you already own, any brand"]),
  svc("native-ac", "buy", "Native Split AC 1.5 Ton", 38999, 120, ["5-star inverter, self-cleaning coils", "Free installation and 5-year warranty"], { tag: "New", originalPrice: 52999 }),
  svc("native-ac", "buy", "Native Split AC 1 Ton", 32999, 120, ["Perfect for rooms up to 120 sq ft"], { originalPrice: 44999 }),
  svc("native-ac", "care", "Extended care plan", 1999, 30, ["2 extra years of free service and repairs"]),
];

export const serviceById = (id: string) => services.find((s) => s.id === id);
export const servicesByCategory = (categoryId: string) => services.filter((s) => s.categoryId === categoryId);
export const categoryOfService = (s: Service) => categories.find((c) => c.id === s.categoryId)!;

/** Home page "Most booked services" */
export const mostBookedIds = [
  "home-cleaning--intense-bathroom-cleaning",
  "salon-men--haircut-for-men",
  "ac-repair--foam-jet-ac-service",
  "salon-women--full-arms-underarms-full-legs-wax",
  "pest-control--cockroach-ant-control",
  "electrician--ceiling-fan-installation",
  "spa-women--swedish-stress-relief-massage",
  "plumber--tap-repair",
  "home-cleaning--sofa-cleaning",
  "carpenter--drill-hang",
];

/** Shared long-form content for the service details modal, keyed by vertical. */
export interface ServiceContent {
  howItWorks: { title: string; text: string }[];
  included: string[];
  excluded: string[];
  brands: string[];
  faqs: { q: string; a: string }[];
}

const faqs = [
  { q: "What if I need to reschedule?", a: "You can reschedule for free up to 3 hours before the slot from My bookings." },
  { q: "Are the professionals background-verified?", a: "Yes. Every professional clears an identity, address and criminal-record check, followed by in-person training." },
  { q: "Do I need to provide anything?", a: "No. The professional carries all tools and products. You only need to provide access to water and a power socket where relevant." },
  { q: "Is there a warranty?", a: "Repairs carry a 30-day service warranty. For other services, tell us within 48 hours if something isn't right and we will fix it." },
];

export const serviceContent: Record<string, ServiceContent> = {
  beauty: {
    howItWorks: [
      { title: "Consultation", text: "Your professional checks your skin or hair type and preferences." },
      { title: "Setup", text: "A hygienic workspace is set up with single-use sheets and sachets." },
      { title: "Service", text: "The treatment is done step by step with sealed, branded products." },
      { title: "Clean-up", text: "All waste is collected and the area is left spotless." },
    ],
    included: ["Sealed, single-use products", "Disposable sheets and towels", "Post-service clean-up"],
    excluded: ["Services not listed in your booking", "Products for you to keep (unless a kit is mentioned)"],
    brands: ["Rica", "O3+", "Sara", "VLCC", "L'Oréal"],
    faqs,
  },
  cleaning: {
    howItWorks: [
      { title: "Inspection", text: "The team walks through the area and notes stains and problem spots." },
      { title: "Dry cleaning", text: "Dusting and vacuuming of all surfaces and corners." },
      { title: "Wet cleaning", text: "Machine scrubbing with professional-grade, safe chemicals." },
      { title: "Final check", text: "You inspect the work together before the team leaves." },
    ],
    included: ["Professional-grade chemicals", "Scrubbing machines and vacuum", "Stain and hard-water treatment"],
    excluded: ["Wall or ceiling washing", "Moving heavy furniture", "Removing paint or cement marks"],
    brands: ["Diversey", "3M", "Kärcher"],
    faqs,
  },
  repairs: {
    howItWorks: [
      { title: "Diagnosis", text: "The technician inspects the issue and identifies the root cause." },
      { title: "Quote", text: "You get a fixed quote from our rate card before any work starts." },
      { title: "Repair", text: "Work is done with genuine spares, only after you approve." },
      { title: "Warranty", text: "Your repair is covered by a 30-day service warranty." },
    ],
    included: ["Visit and diagnosis", "Labour for the listed job", "30-day service warranty"],
    excluded: ["Cost of spare parts", "Masonry or civil work", "Ladders above 10 ft"],
    brands: ["Bosch", "Havells", "Anchor", "Jaquar"],
    faqs,
  },
  native: {
    howItWorks: [
      { title: "Order", text: "Pick a model and a delivery slot that suits you." },
      { title: "Delivery", text: "The product arrives sealed with the installation expert." },
      { title: "Free installation", text: "Fitted, tested and demonstrated in a single visit." },
      { title: "Care", text: "Track warranty and request service from your profile." },
    ],
    included: ["Free standard installation", "Product demo", "Brand warranty"],
    excluded: ["Extra piping, wiring or carpentry", "Dismantling of old products"],
    brands: ["Native by FixIn"],
    faqs,
  },
  househelp: {
    howItWorks: [
      { title: "Book", text: "Choose how many hours of help you need." },
      { title: "Matched in minutes", text: "A verified helper nearby is assigned right away." },
      { title: "Get things done", text: "Share your to-do list when the helper arrives." },
      { title: "Pay per hour", text: "Extend in the app if you need more time." },
    ],
    included: ["Sweeping, mopping, dusting", "Utensils and laundry", "Kitchen prep"],
    excluded: ["Deep cleaning with machines", "Cooking full meals", "Cleaning supplies"],
    brands: ["FixIn verified helpers"],
    faqs,
  },
};

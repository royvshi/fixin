type Block = { h: string; p: string[] };
export const STATIC_PAGES: Record<string, { title: string; intro: string; blocks: Block[]; form?: "contact" | "pro"; reviews?: boolean }> = {
  about: {
    title: "About FixIn",
    intro: "FixIn is a technology platform that brings trusted home services to your doorstep – from beauty and wellness to cleaning, repairs and smart home products.",
    blocks: [
      { h: "Who we are", p: ["We partner with thousands of trained, background-verified professionals and give them the tools, training, products and financing they need to deliver a consistent, high-quality experience in your home."] },
      { h: "How we do it", p: ["Every service on FixIn has a standardised process and upfront, fixed pricing. You choose a slot, we match you with a top-rated professional nearby, and you pay only when you are satisfied."] },
      { h: "Our promise", p: ["Verified professionals, transparent pricing, on-time arrival and a warranty on every repair. If something isn't right, our support team will make it right."] },
    ],
  },
  "investor-relations": {
    title: "Investor relations",
    intro: "Information for shareholders and analysts following FixIn Technologies.",
    blocks: [
      { h: "Financial reports", p: ["Quarterly results, annual reports and investor presentations are published here after each board meeting. This demo site carries no real financial data."] },
      { h: "Governance", p: ["Our board committees, code of conduct and policies on related-party transactions are reviewed annually."] },
      { h: "Contact", p: ["Reach the investor relations desk through the contact page and select “Investor query”."] },
    ],
  },
  terms: {
    title: "Terms & conditions",
    intro: "These terms govern your use of the FixIn website and apps. By booking a service you agree to them.",
    blocks: [
      { h: "1. Services", p: ["FixIn is a marketplace that connects customers with independent service professionals. The professional who accepts your booking is responsible for delivering the service."] },
      { h: "2. Bookings and payments", p: ["Prices shown at checkout are final and include applicable taxes and fees. You may pay online or after the service where that option is offered."] },
      { h: "3. Cancellations", p: ["Cancellations are free up to 3 hours before the slot. A fee may apply after that to compensate the professional for reserved time."] },
      { h: "4. Warranty and liability", p: ["Repair jobs carry a 30-day service warranty. FixIn's liability is limited to the amount paid for the booking in question."] },
    ],
  },
  privacy: {
    title: "Privacy policy",
    intro: "We collect only what we need to deliver your service, and we never sell your personal data.",
    blocks: [
      { h: "What we collect", p: ["Your name, phone number, addresses, booking history and device information. This demo stores all of it only in your browser's local storage."] },
      { h: "How we use it", p: ["To match you with a professional, send booking updates, prevent fraud and improve our services."] },
      { h: "Your choices", p: ["You can edit or delete your profile and saved addresses at any time, and request a copy of your data from support."] },
    ],
  },
  "anti-discrimination": {
    title: "Anti-discrimination policy",
    intro: "FixIn is for everyone. We do not tolerate discrimination against customers or professionals.",
    blocks: [
      { h: "Our commitment", p: ["Customers and professionals must treat each other with respect regardless of religion, caste, gender, sexual orientation, disability, age or place of origin."] },
      { h: "Reporting", p: ["If you experience or witness discrimination, report it from the Help centre. We review every report and may suspend accounts that breach this policy."] },
    ],
  },
  careers: {
    title: "Careers",
    intro: "Help us build the future of home services. We are a team of engineers, designers, operators and trainers.",
    blocks: [
      { h: "Open roles", p: ["Senior Frontend Engineer · Gurugram", "Product Designer · Bengaluru", "City Operations Lead · Pune", "Beauty Trainer · Mumbai"] },
      { h: "Life at FixIn", p: ["Small teams with real ownership, a strong writing culture, and a bias for getting into the field to learn from professionals and customers."] },
      { h: "How to apply", p: ["Send your résumé and a short note about something you built through the contact page."] },
    ],
  },
  reviews: {
    title: "Customer reviews",
    intro: "What customers say after their FixIn service.",
    blocks: [],
    reviews: true,
  },
  contact: {
    title: "Contact us",
    intro: "For help with a booking, the fastest route is Profile → Help centre. For anything else, write to us below.",
    blocks: [{ h: "Registered office", p: ["FixIn Technologies, Tower B, Sector 63, Noida, Uttar Pradesh 201301", "Support hours: 7 AM – 10 PM, every day"] }],
    form: "contact",
  },
  "register-professional": {
    title: "Register as a professional",
    intro: "Join thousands of partners who earn more with FixIn. Flexible hours, weekly payouts, free training.",
    blocks: [
      { h: "Why partner with us", p: ["Steady stream of nearby jobs, transparent earnings, insurance cover and access to low-cost product kits."] },
      { h: "What you need", p: ["A government ID, address proof, a smartphone and at least one year of experience in your trade."] },
    ],
    form: "pro",
  },
};


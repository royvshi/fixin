# FixIn

A fully clickable frontend for an at-home services marketplace: cleaning, salon, spa, repairs and more.

**Live:** https://fixin-home-services.vercel.app

## Stack

Next.js 14 (App Router) · TypeScript · Tailwind CSS · Zustand (persisted cart, location, auth, bookings) · Framer Motion · Embla Carousel · lucide-react

Data is mocked in `src/data/*.ts` and served through `src/lib/api.ts`, which adds a 300–600 ms delay so loading states are visible. Swap the bodies of those functions to connect a real backend; the UI doesn't change.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000 (redirects to `/delhi-ncr`).

**Mock OTP:** `1234` (any 10-digit phone number).

## Routes

| Route | Page |
|---|---|
| `/[city]` | Home |
| `/[city]/[vertical]` | Vertical (househelp, beauty, native, cleaning, repairs) |
| `/[city]/c/[slug]` | Tier picker for categories with tiers |
| `/[city]/s/[slug]` | Category booking page |
| `/checkout` | Cart, address, slot, offers, payment |
| `/auth` | Phone + OTP login |
| `/bookings`, `/booking/[id]` | Bookings list and details |
| `/profile` | Profile and settings |

## Deploys

Every push to `main` deploys to Vercel automatically.

"use client";
import Link from "next/link";
import { Tile } from "@/components/home/sections";
import { categories, homeTiles } from "@/data/categories";
import { servicesByCategory } from "@/data/services";
import { categoryHref, useShell } from "@/lib/shell";
import { Footer } from "./Footer";
import { Header } from "./Header";

function Illustration() {
  return (
    <svg viewBox="0 0 320 200" className="mt-8 w-full max-w-[340px]" role="img" aria-label="A bird sitting on a bench next to a FixIn sign">
      <ellipse cx="160" cy="182" rx="140" ry="10" fill="#F5F5F5" />
      {/* bench */}
      <rect x="40" y="118" width="150" height="10" rx="3" fill="#545454" />
      <rect x="40" y="88" width="150" height="8" rx="3" fill="#8A8A8A" />
      <rect x="40" y="102" width="150" height="8" rx="3" fill="#8A8A8A" />
      <rect x="52" y="88" width="6" height="92" fill="#0F0F0F" />
      <rect x="172" y="88" width="6" height="92" fill="#0F0F0F" />
      {/* bird */}
      <ellipse cx="112" cy="104" rx="17" ry="13" fill="#6E42E5" />
      <circle cx="126" cy="92" r="9" fill="#6E42E5" />
      <path d="M134 92l10 3-10 3z" fill="#F5A623" />
      <circle cx="128" cy="90" r="1.6" fill="#fff" />
      <path d="M96 104l-14 8 14 2z" fill="#5A32CC" />
      <path d="M108 116v6M116 116v6" stroke="#F5A623" strokeWidth="2" />
      {/* sign */}
      <rect x="246" y="70" width="6" height="110" fill="#0F0F0F" />
      <rect x="220" y="40" width="58" height="58" rx="14" fill="#0F0F0F" />
      <text x="249" y="78" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="24" fill="#fff">
        FI
      </text>
    </svg>
  );
}

export function NotFoundView() {
  const { city } = useShell();
  const link = "text-sm text-muted hover:text-primary hover:underline";
  const groups = [
    { title: "Explore AC & Appliance Repair", links: [...servicesByCategory("ac-repair").slice(0, 3), ...servicesByCategory("appliance-repair").slice(0, 3)].map((s) => [s.title, `/${city}/s/${s.categoryId}`]) },
    { title: "Trending categories", links: categories.slice(1, 7).map((c) => [c.name, categoryHref(city, c)]) },
    { title: "Most frequently searched", links: categories.slice(7, 13).map((c) => [c.name, categoryHref(city, c)]) },
    { title: "Recently booked", links: categories.slice(13).map((c) => [c.name, categoryHref(city, c)]) },
  ];
  return (
    <>
      <Header />
      <main id="main" className="container-page py-10">
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold text-primary">404</p>
            <h1 className="mt-2 text-3xl font-bold leading-tight tracking-tight md:text-4xl">We&apos;re sorry, we couldn&apos;t find what you were looking for!</h1>
            <Link href={`/${city}`} className="btn-primary mt-6">
              Back to home
            </Link>
            <Illustration />
          </div>
          <div className="card p-6">
            <h2 className="mb-6 text-lg font-semibold">Explore other services present in your area</h2>
            <div className="grid grid-cols-4 gap-x-3 gap-y-5">
              {homeTiles.slice(0, 8).map((t) => (
                <Tile key={t.id} tile={t} />
              ))}
            </div>
          </div>
        </div>
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {groups.map((g) => (
            <div key={g.title}>
              <h2 className="text-base font-semibold">{g.title}</h2>
              <ul className="mt-3 space-y-2">
                {g.links.map(([label, href]) => (
                  <li key={label}>
                    <Link href={href} className={link}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}

"use client";
import { Star } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { reviews } from "@/data/reviews";
import { STATIC_PAGES } from "@/data/staticPages";
import { useShell } from "@/lib/shell";
import { toast } from "@/store/ui";
import { Footer } from "./Footer";
import { Header } from "./Header";

function LeadForm({ kind }: { kind: "contact" | "pro" }) {
  const [sent, setSent] = useState(false);
  const input = "h-11 w-full rounded-btn border border-line px-3 text-sm outline-none focus:border-primary";
  if (sent) return <p className="mt-8 rounded-tile bg-success-soft p-4 text-sm font-medium text-success">Thanks! We have received your details and will get back to you within 2 working days.</p>;
  return (
    <form
      className="card mt-8 space-y-3 p-5"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
        toast(kind === "pro" ? "Registration received" : "Message sent");
      }}
    >
      <h2 className="text-lg font-semibold">{kind === "pro" ? "Start your registration" : "Send us a message"}</h2>
      <input required aria-label="Full name" placeholder="Full name" className={input} />
      <input required aria-label="Phone number" placeholder="Phone number" inputMode="numeric" pattern="[0-9]{10}" title="10-digit phone number" className={input} />
      {kind === "pro" ? (
        <select required aria-label="Your trade" defaultValue="" className={input}>
          <option value="" disabled>Select your trade</option>
          {["Beautician", "Barber", "Massage therapist", "Cleaner", "AC technician", "Electrician", "Plumber", "Carpenter"].map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      ) : (
        <textarea required aria-label="Message" placeholder="How can we help?" rows={4} className={`${input} h-auto py-2`} />
      )}
      <button type="submit" className="btn-primary w-full">
        {kind === "pro" ? "Register" : "Send message"}
      </button>
    </form>
  );
}

export function StaticPage({ slug }: { slug: string }) {
  const page = STATIC_PAGES[slug];
  const { city } = useShell();
  return (
    <>
      <Header variant="simple" back />
      <main id="main" className="container-page max-w-[760px] py-10">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">{page.title}</h1>
        <p className="mt-3 text-base leading-relaxed text-muted">{page.intro}</p>
        {page.blocks.map((b) => (
          <section key={b.h} className="mt-8">
            <h2 className="text-xl font-semibold">{b.h}</h2>
            {b.p.map((t) => (
              <p key={t} className="mt-2 text-sm leading-relaxed text-muted">
                {t}
              </p>
            ))}
          </section>
        ))}
        {page.reviews && (
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {reviews.slice(0, 16).map((r) => (
              <li key={r.id} className="card p-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold">{r.name}</p>
                  <span className="flex items-center gap-1 text-xs font-semibold">
                    <Star className="h-3 w-3 fill-star text-star" /> {r.rating}
                  </span>
                </div>
                <p className="text-xs text-muted">{r.date} · {r.area}</p>
                <p className="mt-2 text-sm text-muted">{r.text}</p>
              </li>
            ))}
          </ul>
        )}
        {page.form && <LeadForm kind={page.form} />}
        <Link href={`/${city}`} className="btn-outline mt-10">
          Explore services
        </Link>
      </main>
      <Footer />
    </>
  );
}

"use client";
import { MapPin, Trash2 } from "lucide-react";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { PROFILE_SECTIONS } from "@/data/profileSections";
import { serviceContent } from "@/data/serviceContent";
import { useShell } from "@/lib/shell";
import { useAuth } from "@/store/auth";
import { useBookings } from "@/store/bookings";
import { useLocation } from "@/store/location";
import { toast, useUI } from "@/store/ui";

export function ProfileSection({ slug }: { slug: string }) {
  const section = PROFILE_SECTIONS[slug];
  const { city } = useShell();
  const user = useAuth((s) => s.user);
  const { saved, current, removeSaved } = useLocation();
  const bookings = useBookings((s) => s.bookings);
  const openModal = useUI((s) => s.openModal);

  return (
    <>
      <Header variant="simple" back />
      <main id="main" className="container-page max-w-[640px] py-8 pb-28">
        <h1 className="text-3xl font-bold">{section.title}</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">{section.text}</p>

        {slug === "addresses" && (
          <>
            <ul className="mt-6 divide-y divide-line">
              {[{ ...current, label: "Current location" }, ...saved].map((a, i) => (
                <li key={`${a.id}-${i}`} className="flex items-start gap-3 py-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-muted" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold">{a.label ?? a.short}</span>
                    <span className="block text-sm text-muted">{a.full}</span>
                  </span>
                  {i > 0 && (
                    <button type="button" aria-label={`Delete ${a.label ?? a.short}`} onClick={() => { removeSaved(a.id); toast("Address removed"); }} className="flex h-8 w-8 items-center justify-center rounded-full text-muted hover:bg-tile hover:text-danger">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </li>
              ))}
            </ul>
            <button type="button" onClick={() => openModal({ type: "location" })} className="btn-outline mt-4">
              Change current location
            </button>
          </>
        )}

        {slug === "help" && (
          <ul className="mt-6 divide-y divide-line">
            {serviceContent.repairs.faqs.map((f) => (
              <li key={f.q} className="py-4">
                <details>
                  <summary className="cursor-pointer text-sm font-semibold">{f.q}</summary>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{f.a}</p>
                </details>
              </li>
            ))}
          </ul>
        )}

        {slug === "wallet" && (
          <div className="mt-6 rounded-card bg-tile p-6">
            <p className="text-sm text-muted">Available balance</p>
            <p className="mt-1 text-3xl font-bold">₹0</p>
          </div>
        )}

        {slug === "ratings" && <p className="mt-6 text-sm">{bookings.length ? `You have ${bookings.length} booking${bookings.length > 1 ? "s" : ""} – ratings open once a service is completed.` : "No completed services yet."}</p>}

        <div className="mt-8 flex flex-wrap gap-3">
          {slug === "help" && (
            <Link href="/contact" className="btn-primary">
              Contact support
            </Link>
          )}
          {slug === "native-devices" && (
            <Link href={`/${city}/native`} className="btn-primary">
              Explore Native products
            </Link>
          )}
          {(slug === "ratings" || slug === "plans" || slug === "wallet" || slug === "payments") && (
            <Link href={user ? "/bookings" : "/auth?redirect=/bookings"} className="btn-primary">
              View my bookings
            </Link>
          )}
          <Link href="/profile" className="btn-outline !py-3">
            Back to profile
          </Link>
        </div>
      </main>
    </>
  );
}

"use client";
import { CalendarCheck, CheckCircle2, MapPin, XCircle } from "lucide-react";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Skeleton } from "@/components/ui/bits";
import { useShell } from "@/lib/shell";
import { formatPrice } from "@/lib/utils";
import { useAuth } from "@/store/auth";
import { useBookings } from "@/store/bookings";
import { toast, useUI } from "@/store/ui";

export function BookingsList() {
  const { hydrated } = useUI();
  const user = useAuth((s) => s.user);
  const bookings = useBookings((s) => s.bookings);
  const { city } = useShell();
  return (
    <>
      <Header variant="simple" title="My bookings" back />
      <main id="main" className="container-page max-w-[720px] py-8 pb-28">
        {!hydrated ? (
          <Skeleton className="h-40 w-full rounded-card" />
        ) : !user ? (
          <div className="py-16 text-center">
            <h1 className="text-2xl font-bold">Log in to see your bookings</h1>
            <Link href="/auth?redirect=/bookings" className="btn-primary mt-6">
              Log in or sign up
            </Link>
          </div>
        ) : !bookings.length ? (
          <div className="flex flex-col items-center py-16 text-center">
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-tile">
              <CalendarCheck className="h-9 w-9 text-muted" strokeWidth={1.5} />
            </span>
            <h1 className="mt-5 text-2xl font-bold">No bookings yet</h1>
            <p className="mt-1 text-sm text-muted">Your upcoming and past services will show up here.</p>
            <Link href={`/${city}`} className="btn-primary mt-6">
              Explore services
            </Link>
          </div>
        ) : (
          <>
            <h1 className="text-2xl font-bold">My bookings</h1>
            <ul className="mt-5 space-y-4">
              {bookings.map((b) => (
                <li key={b.id}>
                  <Link href={`/booking/${b.id}`} className="card block p-5 transition hover:-translate-y-0.5 hover:shadow-lift">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate font-semibold">{b.items.map((i) => i.name).join(", ")}</p>
                        <p className="mt-1 text-sm text-muted">
                          {b.slot.date} · {b.slot.time}
                        </p>
                      </div>
                      <span className={`shrink-0 rounded px-2 py-0.5 text-xs font-semibold ${b.status === "Confirmed" ? "bg-success-soft text-success" : "bg-tile text-muted"}`}>{b.status}</span>
                    </div>
                    <p className="mt-3 flex items-center justify-between border-t border-line pt-3 text-sm">
                      <span className="text-muted">Booking {b.id}</span>
                      <span className="font-semibold">{formatPrice(b.total)}</span>
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </main>
    </>
  );
}

export function BookingDetails({ id }: { id: string }) {
  const { hydrated, openModal } = useUI();
  const booking = useBookings((s) => s.bookings.find((b) => b.id === id));
  const cancel = useBookings((s) => s.cancel);
  const { city } = useShell();
  return (
    <>
      <Header variant="simple" title="Booking details" />
      <main id="main" className="container-page max-w-[640px] py-8 pb-28">
        {!hydrated ? (
          <Skeleton className="h-80 w-full rounded-card" />
        ) : !booking ? (
          <div className="py-16 text-center">
            <h1 className="text-2xl font-bold">We couldn&apos;t find this booking</h1>
            <p className="mt-1 text-sm text-muted">It may have been made on another device.</p>
            <Link href="/bookings" className="btn-primary mt-6">
              View my bookings
            </Link>
          </div>
        ) : (
          <>
            <div className="flex flex-col items-center text-center">
              {booking.status === "Confirmed" ? <CheckCircle2 className="h-16 w-16 text-success" strokeWidth={1.5} /> : <XCircle className="h-16 w-16 text-muted" strokeWidth={1.5} />}
              <h1 className="mt-3 text-2xl font-bold">{booking.status === "Confirmed" ? "Booking confirmed!" : "Booking cancelled"}</h1>
              <p className="mt-1 text-sm text-muted">
                Booking ID {booking.id} · details sent to {booking.phone}
              </p>
            </div>
            <div className="card mt-6 divide-y divide-line">
              <p className="flex items-start gap-3 p-4 text-sm">
                <CalendarCheck className="mt-0.5 h-5 w-5 shrink-0 text-muted" />
                <span>
                  <span className="block font-semibold">
                    {booking.slot.date} · {booking.slot.time}
                  </span>
                  <span className="text-muted">A professional will be assigned 1 hour before the slot.</span>
                </span>
              </p>
              <p className="flex items-start gap-3 p-4 text-sm">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-muted" />
                <span>
                  <span className="block font-semibold">{booking.address.label ?? booking.address.short}</span>
                  <span className="text-muted">{booking.address.full}</span>
                </span>
              </p>
              <ul className="space-y-2 p-4 text-sm">
                {booking.items.map((i) => (
                  <li key={i.key} className="flex justify-between gap-3">
                    <span className="min-w-0 truncate">
                      {i.name} <span className="text-muted">× {i.qty}</span>
                    </span>
                    <span>{formatPrice(i.price * i.qty)}</span>
                  </li>
                ))}
              </ul>
              <p className="flex justify-between p-4 text-sm">
                <span className="text-muted">Paid via {booking.payment} (incl. taxes and fee)</span>
                <span className="font-bold">{formatPrice(booking.total)}</span>
              </p>
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link href="/bookings" className="btn-outline flex-1 !py-3">
                View all bookings
              </Link>
              <Link href={`/${city}`} className="btn-primary flex-1">
                Back to home
              </Link>
            </div>
            {booking.status === "Confirmed" && (
              <button
                type="button"
                onClick={() =>
                  openModal({
                    type: "confirm",
                    title: "Cancel this booking?",
                    text: "Free cancellation up to 3 hours before the slot.",
                    confirmLabel: "Cancel booking",
                    danger: true,
                    onConfirm: () => {
                      cancel(booking.id);
                      toast("Booking cancelled");
                    },
                  })
                }
                className="mt-4 w-full py-2 text-sm font-semibold text-danger hover:underline"
              >
                Cancel booking
              </button>
            )}
          </>
        )}
      </main>
    </>
  );
}

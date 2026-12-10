"use client";
import { Banknote, CalendarClock, Check, ChevronDown, CreditCard, Info, Landmark, Loader2, MapPin, Percent, Phone, ShoppingCart, Smartphone } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CartLine } from "@/components/category/SideCards";
import { Header } from "@/components/layout/Header";
import { Skeleton } from "@/components/ui/bits";
import { categoryBySlug, categoryDisplayName } from "@/data/categories";
import { offerDiscount } from "@/data/offers";
import { api } from "@/lib/api";
import { smoothScrollTo } from "@/lib/scroll";
import { useShell } from "@/lib/shell";
import { cn, formatPrice } from "@/lib/utils";
import { useAuth } from "@/store/auth";
import { useBookings } from "@/store/bookings";
import { cartDuration, cartMrp, cartTotal, groupByCategory, useCart } from "@/store/cart";
import { toast, useUI } from "@/store/ui";
import type { Address, Offer } from "@/types";
import { AddressModal, OffersModal, PolicyModal, SlotModal, type Slot } from "./CheckoutModals";

const PAYMENTS = [
  { id: "UPI", label: "UPI", hint: "Google Pay, PhonePe, Paytm and more", Icon: Smartphone },
  { id: "Card", label: "Credit or debit card", hint: "Visa, Mastercard, RuPay", Icon: CreditCard },
  { id: "Net banking", label: "Net banking", hint: "All major banks supported", Icon: Landmark },
  { id: "Pay after service", label: "Pay after service", hint: "Cash or online once the job is done", Icon: Banknote },
];

function Step({ n, title, done, locked, summary, Icon, children }: { n: number; title: string; done: boolean; locked?: boolean; summary?: React.ReactNode; Icon: typeof Phone; children?: React.ReactNode }) {
  const [open, setOpen] = useState(true);
  return (
    <section className={cn("card p-5", locked && "opacity-55")} aria-label={`Step ${n}: ${title}`}>
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} disabled={locked} className="flex w-full items-center gap-3 text-left">
        <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-full", done ? "bg-success text-white" : "bg-tile text-ink")}>
          {done ? <Check className="h-4 w-4" aria-label="Completed" /> : <Icon className="h-4 w-4" />}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-base font-semibold">{title}</span>
          {summary && <span className="block truncate text-sm text-muted">{summary}</span>}
        </span>
        {!locked && children && <ChevronDown className={cn("h-4 w-4 text-muted transition", open && "rotate-180")} />}
      </button>
      {open && !locked && children && <div className="mt-4 pl-12">{children}</div>}
    </section>
  );
}

export function CheckoutPage() {
  const router = useRouter();
  const { city } = useShell();
  const hydrated = useUI((s) => s.hydrated);
  const user = useAuth((s) => s.user);
  const { items, tiers } = useCart();

  const [address, setAddress] = useState<Address | null>(null);
  const [slot, setSlot] = useState<Slot | null>(null);
  const [payment, setPayment] = useState("");
  const [coupon, setCoupon] = useState<Offer | null>(null);
  const [avoidCall, setAvoidCall] = useState(false);
  const [modal, setModal] = useState<"address" | "slot" | "offers" | "policy" | null>(null);
  const [taxInfo, setTaxInfo] = useState(false);
  const [paying, setPaying] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);
  const taxRef = useRef<HTMLDivElement>(null);

  const subtotal = cartTotal(items);
  const mrp = cartMrp(items);
  const couponOff = offerDiscount(coupon ?? undefined, subtotal);
  const platformFee = 49;
  const gst = Math.round((subtotal - couponOff) * 0.05);
  const peak = slot?.extra ? 50 : 0;
  const fees = platformFee + gst + peak;
  const total = subtotal - couponOff + fees;

  useEffect(() => {
    if (coupon && couponOff === 0) setCoupon(null);
  }, [coupon, couponOff]);

  useEffect(() => {
    if (!taxInfo) return;
    const out = (e: MouseEvent) => !taxRef.current?.contains(e.target as Node) && setTaxInfo(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setTaxInfo(false);
    document.addEventListener("mousedown", out);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", out);
      document.removeEventListener("keydown", esc);
    };
  }, [taxInfo]);

  const pay = async () => {
    if (!user || !address || !slot || !payment) return;
    setPaying(true);
    await api.pay();
    const id = `FX${Date.now().toString(36).toUpperCase()}`;
    useBookings.getState().add({ id, createdAt: new Date().toISOString(), items, address, slot: { date: slot.date, time: slot.time }, payment, total, phone: `${user.countryCode} ${user.phone}`, status: "Confirmed" });
    router.replace(`/booking/${id}`);
    useCart.getState().clear();
  };

  if (!hydrated)
    return (
      <>
        <Header variant="simple" title="Checkout" />
        <div className="container-page grid gap-8 py-8 lg:grid-cols-2" aria-busy="true">
          <Skeleton className="h-64 w-full rounded-card" />
          <Skeleton className="h-96 w-full rounded-card" />
        </div>
      </>
    );

  if (!items.length && !paying)
    return (
      <>
        <Header variant="simple" title="Checkout" back />
        <main id="main" className="container-page flex flex-col items-center py-24 text-center">
          <span className="flex h-20 w-20 items-center justify-center rounded-full bg-tile">
            <ShoppingCart className="h-9 w-9 text-muted" strokeWidth={1.5} />
          </span>
          <h1 className="mt-5 text-2xl font-bold">Your cart is empty</h1>
          <p className="mt-1 text-sm text-muted">Add a service to get started.</p>
          <Link href={`/${city}`} className="btn-primary mt-6">
            Explore services
          </Link>
        </main>
      </>
    );

  const row = "flex items-center justify-between text-sm";
  return (
    <>
      <Header variant="simple" title="Checkout" back />
      <main id="main" className="container-page grid max-w-[1040px] gap-6 py-6 pb-32 lg:grid-cols-2 lg:gap-10 lg:py-8">
        {/* ---------------- left: steps ---------------- */}
        <div className="space-y-4">
          {mrp > subtotal && (
            <p className="flex items-center gap-2 rounded-tile bg-success-soft px-4 py-3 text-sm font-medium text-success">
              <Percent className="h-4 w-4" /> Saving {formatPrice(mrp - subtotal + couponOff)} on this order
            </p>
          )}
          {!user ? (
            <section className="card p-5">
              <h2 className="text-base font-semibold">Account</h2>
              <p className="mt-1 text-sm text-muted">To book the service, please login or sign up</p>
              <Link href="/auth?redirect=/checkout" className="btn-primary mt-4 w-full">
                Login
              </Link>
            </section>
          ) : (
            <>
              <Step n={1} title="Send booking details to" done Icon={Phone} summary={`${user.countryCode} ${user.phone}`} />
              <Step n={2} title="Address" done={!!address} Icon={MapPin} summary={address ? `${address.label ?? address.short} – ${address.full}` : undefined}>
                {address ? (
                  <button type="button" onClick={() => setModal("address")} className="btn-outline !py-2">
                    Change address
                  </button>
                ) : (
                  <button type="button" onClick={() => setModal("address")} className="btn-primary w-full">
                    Select an address
                  </button>
                )}
              </Step>
              <Step n={3} title="Slot" done={!!slot} locked={!address} Icon={CalendarClock} summary={slot ? `${slot.date} · ${slot.time}` : undefined}>
                {slot ? (
                  <button type="button" onClick={() => setModal("slot")} className="btn-outline !py-2">
                    Change slot
                  </button>
                ) : (
                  <button type="button" onClick={() => setModal("slot")} className="btn-primary w-full">
                    Select time &amp; date
                  </button>
                )}
              </Step>
              <Step n={4} title="Payment method" done={!!payment} locked={!slot} Icon={CreditCard} summary={payment || undefined}>
                <div role="radiogroup" aria-label="Payment method" className="space-y-2">
                  {PAYMENTS.map(({ id, label, hint, Icon }) => (
                    <label key={id} className={cn("flex cursor-pointer items-center gap-3 rounded-tile border p-3 transition", payment === id ? "border-primary bg-primary-soft" : "border-line hover:bg-tile")}>
                      <input type="radio" name="payment" checked={payment === id} onChange={() => setPayment(id)} className="h-4 w-4 accent-primary" />
                      <Icon className="h-5 w-5 text-muted" />
                      <span>
                        <span className="block text-sm font-semibold">{label}</span>
                        <span className="block text-xs text-muted">{hint}</span>
                      </span>
                    </label>
                  ))}
                </div>
                <button type="button" onClick={pay} disabled={!payment || paying} className="btn-primary mt-4 w-full !py-3.5">
                  {paying ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Processing payment…
                    </>
                  ) : (
                    `Proceed to pay ${formatPrice(total)}`
                  )}
                </button>
              </Step>
            </>
          )}

          <section className="card p-5">
            <h2 className="text-base font-semibold">Cancellation &amp; reschedule policy</h2>
            <p className="mt-1 text-sm text-muted">Free cancellations if done more than 3 hrs before the service or if a professional isn&apos;t assigned. A fee will be charged otherwise.</p>
            <button type="button" onClick={() => setModal("policy")} className="mt-2 text-sm font-semibold text-primary hover:underline">
              Learn more
            </button>
          </section>
        </div>

        {/* ---------------- right: cart & summary ---------------- */}
        <div className="space-y-4">
          <section className="card p-5">
            {groupByCategory(items).map((g, gi) => {
              const c = categoryBySlug(g.categoryId);
              return (
                <div key={g.categoryId} className={cn(gi > 0 && "mt-5 border-t border-line pt-5")}>
                  <h2 className="text-lg font-semibold">{c ? categoryDisplayName(c, tiers[c.id]) : "Services"}</h2>
                  <ul className="mt-4 space-y-4">
                    {g.items.map((i) => (
                      <CartLine key={i.key} item={i} />
                    ))}
                  </ul>
                </div>
              );
            })}
            <label className="mt-5 flex cursor-pointer items-center gap-3 border-t border-line pt-4 text-sm">
              <input type="checkbox" checked={avoidCall} onChange={(e) => setAvoidCall(e.target.checked)} className="h-4 w-4 accent-primary" />
              Avoid calling before reaching the location
            </label>
          </section>

          <section className="card p-5">
            {coupon ? (
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-success text-white">
                  <Check className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-success">You saved {formatPrice(couponOff)} with {coupon.code}</p>
                  <p className="text-xs text-muted">{coupon.title}</p>
                </div>
                <button type="button" onClick={() => { setCoupon(null); toast("Coupon removed"); }} className="text-sm font-semibold text-danger hover:underline">
                  Remove
                </button>
              </div>
            ) : (
              <button type="button" onClick={() => (user ? setModal("offers") : router.push("/auth?redirect=/checkout"))} className="flex w-full items-center gap-3 text-left">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-success text-white">
                  <Percent className="h-4 w-4" />
                </span>
                <span className="flex-1 text-sm font-semibold">Coupons and offers</span>
                <span className="text-sm font-semibold text-primary">{user ? "View offers ›" : "Login/Sign up to view offers"}</span>
              </button>
            )}
          </section>

          <section ref={summaryRef} id="summary" className="card scroll-mt-24 p-5">
            <h2 className="text-lg font-semibold">Payment summary</h2>
            <div className="mt-4 space-y-3">
              <p className={row}>
                <span>Item total</span>
                <span>{formatPrice(mrp)}</span>
              </p>
              {mrp > subtotal && (
                <p className={cn(row, "text-success")}>
                  <span>Item discount</span>
                  <span>-{formatPrice(mrp - subtotal)}</span>
                </p>
              )}
              {couponOff > 0 && (
                <p className={cn(row, "text-success")}>
                  <span>Coupon discount</span>
                  <span>-{formatPrice(couponOff)}</span>
                </p>
              )}
              <div className={cn(row, "relative")} ref={taxRef}>
                <span className="flex items-center gap-1.5">
                  Taxes and fee
                  <button type="button" aria-label="Taxes and fee breakdown" aria-expanded={taxInfo} onClick={() => setTaxInfo((t) => !t)} className="flex h-5 w-5 items-center justify-center rounded-full text-muted hover:bg-tile">
                    <Info className="h-4 w-4" />
                  </button>
                </span>
                <span>{formatPrice(fees)}</span>
                {taxInfo && (
                  <div role="dialog" aria-label="Taxes and fee breakdown" className="absolute left-0 top-7 z-20 w-64 space-y-2 rounded-tile border border-line bg-white p-4 text-xs shadow-lift">
                    <p className="text-sm font-semibold">Taxes and fee</p>
                    <p className="flex justify-between"><span className="text-muted">Platform fee</span><span>{formatPrice(platformFee)}</span></p>
                    <p className="flex justify-between"><span className="text-muted">GST (5%)</span><span>{formatPrice(gst)}</span></p>
                    {peak > 0 && <p className="flex justify-between"><span className="text-muted">Peak-hour slot charge</span><span>{formatPrice(peak)}</span></p>}
                    <p className="border-t border-line pt-2 text-muted">The platform fee helps us run support, safety checks and professional training.</p>
                  </div>
                )}
              </div>
              <p className={cn(row, "border-t border-line pt-3 font-semibold")}>
                <span>Total amount</span>
                <span>{formatPrice(total)}</span>
              </p>
              <p className={cn(row, "border-t border-line pt-3 text-base font-bold")}>
                <span>Amount to pay</span>
                <span>{formatPrice(total)}</span>
              </p>
            </div>
          </section>
        </div>
      </main>

      <div className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white">
        <div className="container-page flex max-w-[1040px] items-center justify-between py-3">
          <p>
            <span className="block text-xs text-muted">Amount to pay</span>
            <span className="text-lg font-bold">{formatPrice(total)}</span>
          </p>
          <button type="button" onClick={() => smoothScrollTo(summaryRef.current)} className="rounded-btn px-3 py-2 text-sm font-semibold text-primary hover:bg-primary-soft">
            View breakup
          </button>
        </div>
      </div>

      <AddressModal open={modal === "address"} onClose={() => setModal(null)} selected={address} onSave={(a) => { setAddress(a); setModal(null); }} />
      <SlotModal open={modal === "slot"} onClose={() => setModal(null)} duration={cartDuration(items)} selected={slot} onSave={(s) => { setSlot(s); setModal(null); }} />
      <OffersModal open={modal === "offers"} onClose={() => setModal(null)} total={subtotal} applied={coupon} onApply={(o) => { setCoupon(o); setModal(null); toast("Coupon applied"); }} />
      <PolicyModal open={modal === "policy"} onClose={() => setModal(null)} />
    </>
  );
}

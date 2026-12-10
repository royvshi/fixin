"use client";
import { MapPin, Percent, Plus, Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { offerDiscount, offers } from "@/data/offers";
import { api } from "@/lib/api";
import { useDebounced } from "@/lib/hooks";
import { cn, formatDuration, formatPrice } from "@/lib/utils";
import { useLocation } from "@/store/location";
import { toast } from "@/store/ui";
import type { Address, Offer } from "@/types";

// ---------------------------------------------------------------- address
export function AddressModal({ open, onClose, selected, onSave }: { open: boolean; onClose: () => void; selected: Address | null; onSave: (a: Address) => void }) {
  return (
    <Modal open={open} onClose={onClose} label="Select an address" width="max-w-[480px]">
      <AddressBody selected={selected} onSave={onSave} />
    </Modal>
  );
}

function AddressBody({ selected, onSave }: { selected: Address | null; onSave: (a: Address) => void }) {
  const { saved, current, addSaved } = useLocation();
  const list = useMemo(() => (saved.some((a) => a.id === current.id) ? saved : [{ ...current, label: current.label ?? "Current location" }, ...saved]), [saved, current]);
  const [pick, setPick] = useState(selected?.id ?? list[0]?.id ?? "");
  const [adding, setAdding] = useState(false);
  const [flat, setFlat] = useState("");
  const [landmark, setLandmark] = useState("");
  const [query, setQuery] = useState("");
  const [place, setPlace] = useState<Address | null>(null);
  const [results, setResults] = useState<Address[]>([]);
  const [labelType, setLabelType] = useState<"Home" | "Other">("Home");
  const [custom, setCustom] = useState("");
  const q = useDebounced(query, 250);

  useEffect(() => {
    if (!q.trim() || place?.short === q) return setResults([]);
    let live = true;
    api.suggestLocations(q).then((r) => live && setResults(r));
    return () => {
      live = false;
    };
  }, [q, place]);

  const input = "h-11 w-full rounded-btn border border-line px-3 text-sm outline-none placeholder:text-muted focus:border-primary";

  if (adding) {
    const ok = flat.trim() && place && (labelType === "Home" || custom.trim());
    const save = () => {
      if (!ok || !place) return;
      const a: Address = { id: `addr-${Date.now()}`, short: place.short, full: `${flat.trim()}, ${landmark.trim() ? `${landmark.trim()}, ` : ""}${place.full}`, flat: flat.trim(), landmark: landmark.trim(), label: labelType === "Home" ? "Home" : custom.trim() };
      addSaved(a);
      toast("Address saved");
      onSave(a);
    };
    return (
      <div className="p-6">
        <h2 className="text-xl font-bold">Add another address</h2>
        <div className="mt-5 space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-3.5 h-4 w-4 text-muted" />
            <input
              autoFocus
              aria-label="Search for area, street or society"
              placeholder="Search for area, street or society"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPlace(null);
              }}
              className={cn(input, "pl-9")}
            />
            {results.length > 0 && (
              <ul className="absolute inset-x-0 top-12 z-10 max-h-56 overflow-y-auto rounded-tile border border-line bg-white py-1 shadow-lift">
                {results.map((r) => (
                  <li key={r.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setPlace(r);
                        setQuery(r.short);
                        setResults([]);
                      }}
                      className="flex w-full items-start gap-2 px-3 py-2 text-left hover:bg-tile"
                    >
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-muted" />
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold">{r.short}</span>
                        <span className="block truncate text-xs text-muted">{r.full}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          {place && <p className="rounded-btn bg-tile px-3 py-2 text-xs text-muted">{place.full}</p>}
          <input aria-label="House or flat number" placeholder="House/Flat number*" value={flat} onChange={(e) => setFlat(e.target.value)} className={input} />
          <input aria-label="Landmark" placeholder="Landmark (optional)" value={landmark} onChange={(e) => setLandmark(e.target.value)} className={input} />
          <fieldset>
            <legend className="mb-2 text-sm font-medium">Save as</legend>
            <div className="flex flex-wrap items-center gap-2">
              {(["Home", "Other"] as const).map((l) => (
                <button key={l} type="button" aria-pressed={labelType === l} onClick={() => setLabelType(l)} className={cn("rounded-btn border px-4 py-2 text-sm", labelType === l ? "border-primary bg-primary-soft font-semibold text-primary" : "border-line hover:bg-tile")}>
                  {l}
                </button>
              ))}
              {labelType === "Other" && <input aria-label="Custom label" placeholder="e.g. Mum's place" value={custom} onChange={(e) => setCustom(e.target.value)} className={cn(input, "!h-10 flex-1")} />}
            </div>
          </fieldset>
        </div>
        <div className="mt-6 flex gap-3">
          <button type="button" onClick={() => setAdding(false)} className="btn-outline flex-1 !py-3">
            Back
          </button>
          <button type="button" disabled={!ok} onClick={save} className="btn-primary flex-1">
            Save
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold">Saved address</h2>
      <button type="button" onClick={() => setAdding(true)} className="mt-4 flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
        <Plus className="h-4 w-4" /> Add another address
      </button>
      <ul className="mt-4 divide-y divide-line" role="radiogroup" aria-label="Saved addresses">
        {list.map((a) => (
          <li key={a.id}>
            <label className="flex cursor-pointer items-start gap-3 py-3.5">
              <input type="radio" name="address" checked={pick === a.id} onChange={() => setPick(a.id)} className="mt-1 h-4 w-4 accent-primary" />
              <span className="min-w-0">
                <span className="block text-sm font-semibold">{a.label ?? a.short}</span>
                <span className="block text-sm text-muted">{a.full}</span>
              </span>
            </label>
          </li>
        ))}
      </ul>
      <button
        type="button"
        disabled={!pick}
        onClick={() => {
          const a = list.find((x) => x.id === pick);
          if (a) onSave(a);
        }}
        className="btn-primary mt-4 w-full"
      >
        Proceed
      </button>
    </div>
  );
}

// ---------------------------------------------------------------- slot
export interface Slot {
  date: string;
  time: string;
  extra: boolean;
}

const TIMES = Array.from({ length: 27 }, (_, i) => {
  const mins = 7 * 60 + i * 30;
  const h = Math.floor(mins / 60);
  return { mins, label: `${((h + 11) % 12) + 1}:${mins % 60 === 0 ? "00" : "30"} ${h < 12 ? "AM" : "PM"}` };
});

export function SlotModal({ open, onClose, duration, selected, onSave }: { open: boolean; onClose: () => void; duration: number; selected: Slot | null; onSave: (s: Slot) => void }) {
  return (
    <Modal open={open} onClose={onClose} label="Select time and date" width="max-w-[520px]">
      <SlotBody duration={duration} selected={selected} onSave={onSave} />
    </Modal>
  );
}

function SlotBody({ duration, selected, onSave }: { duration: number; selected: Slot | null; onSave: (s: Slot) => void }) {
  const days = useMemo(() => {
    const now = new Date();
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
      return { i, weekday: d.toLocaleDateString("en-IN", { weekday: "short" }), day: d.getDate(), label: d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" }) };
    });
  }, []);
  const nowMins = new Date().getHours() * 60 + new Date().getMinutes();
  const isOff = (d: number, k: number, mins: number) => (d === 0 && mins < nowMins + 60) || (k * 7 + d * 3) % 5 === 0;
  // open on the chosen day, or the first day that still has a free slot
  const [day, setDay] = useState(() => {
    const picked = days.findIndex((d) => d.label === selected?.date);
    return picked >= 0 ? picked : Math.max(0, days.findIndex((d) => TIMES.some((t, k) => !isOff(d.i, k, t.mins))));
  });
  const [time, setTime] = useState(selected?.time ?? "");
  const disabled = (k: number, mins: number) => isOff(day, k, mins);
  const extra = (mins: number) => mins < 8 * 60 || mins >= 19 * 60;
  const chosen = TIMES.find((t) => t.label === time);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold">When should the professional arrive?</h2>
      <p className="mt-1 text-sm text-muted">Your service will take approx. {formatDuration(Math.max(duration, 30))}</p>
      <div className="no-scrollbar -mx-6 mt-5 flex gap-2.5 overflow-x-auto px-6" role="radiogroup" aria-label="Day">
        {days.map((d) => (
          <button
            key={d.i}
            type="button"
            role="radio"
            aria-checked={day === d.i}
            onClick={() => {
              setDay(d.i);
              setTime("");
            }}
            className={cn("flex w-16 shrink-0 flex-col items-center rounded-btn border py-2 transition", day === d.i ? "border-primary bg-primary-soft text-primary" : "border-line hover:bg-tile")}
          >
            <span className="text-xs">{d.weekday}</span>
            <span className="text-lg font-semibold">{d.day}</span>
          </button>
        ))}
      </div>
      <h3 className="mt-6 text-base font-semibold">Select start time of service</h3>
      <div className="mt-3 grid grid-cols-3 gap-2.5" role="radiogroup" aria-label="Start time">
        {TIMES.map((t, k) => {
          const off = disabled(k, t.mins);
          return (
            <button
              key={t.label}
              type="button"
              role="radio"
              aria-checked={time === t.label}
              disabled={off}
              onClick={() => setTime(t.label)}
              className={cn(
                "relative rounded-btn border py-2.5 text-sm transition",
                off ? "cursor-not-allowed border-line bg-tile text-muted/50 line-through" : time === t.label ? "border-primary bg-primary-soft font-semibold text-primary" : "border-line hover:bg-tile"
              )}
            >
              {t.label}
              {extra(t.mins) && !off && <span className="absolute -top-2 right-1 rounded bg-[#FBF1D6] px-1 text-[9px] font-semibold text-[#8A6100]">Extra charge</span>}
            </button>
          );
        })}
      </div>
      <button type="button" disabled={!chosen} onClick={() => chosen && onSave({ date: days[day].label, time: chosen.label, extra: extra(chosen.mins) })} className="btn-primary sticky bottom-0 mt-6 w-full">
        Proceed to checkout
      </button>
    </div>
  );
}

// ---------------------------------------------------------------- offers & policy
export function OffersModal({ open, onClose, total, applied, onApply }: { open: boolean; onClose: () => void; total: number; applied: Offer | null; onApply: (o: Offer) => void }) {
  return (
    <Modal open={open} onClose={onClose} label="Coupons and offers" width="max-w-[480px]">
      <div className="p-6">
        <h2 className="text-xl font-bold">Coupons and offers</h2>
        <ul className="mt-4 space-y-3">
          {offers.map((o) => {
            const saving = offerDiscount(o, total);
            return (
              <li key={o.id} className="flex items-center gap-3 rounded-tile border border-dashed border-line p-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-success text-white">
                  <Percent className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold">{o.title}</p>
                  <p className="text-xs text-muted">
                    {o.subtitle} · Code <span className="font-semibold text-ink">{o.code}</span>
                  </p>
                  {saving > 0 ? <p className="mt-0.5 text-xs font-medium text-success">Save {formatPrice(saving)} on this order</p> : <p className="mt-0.5 text-xs text-danger">Add {formatPrice((o.minOrder ?? 0) - total)} more to use this</p>}
                </div>
                <button type="button" disabled={saving === 0 || applied?.id === o.id} onClick={() => onApply(o)} className="rounded-btn px-3 py-2 text-sm font-semibold text-primary hover:bg-primary-soft disabled:text-muted disabled:hover:bg-transparent">
                  {applied?.id === o.id ? "Applied" : "Apply"}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </Modal>
  );
}

export function PolicyModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const rows = [
    ["More than 3 hrs before the service", "Free"],
    ["Within 3 hrs of the service", "₹50"],
    ["After the professional is on the way", "₹100"],
  ];
  return (
    <Modal open={open} onClose={onClose} label="Cancellation and reschedule policy" width="max-w-[480px]">
      <div className="p-6">
        <h2 className="text-xl font-bold">Cancellation &amp; reschedule policy</h2>
        <p className="mt-2 text-sm text-muted">Plans change – we get it. Here is what a cancellation or reschedule costs, depending on when you do it.</p>
        <table className="mt-4 w-full text-sm">
          <thead>
            <tr className="border-b border-line text-left text-muted">
              <th className="py-2 font-medium">Time</th>
              <th className="py-2 text-right font-medium">Fee</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([when, fee]) => (
              <tr key={when} className="border-b border-line">
                <td className="py-3">{when}</td>
                <td className="py-3 text-right font-semibold">{fee}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-4 text-xs text-muted">The fee goes to the professional as compensation for their reserved time and travel.</p>
        <button type="button" onClick={onClose} className="btn-primary mt-5 w-full">
          Okay, got it
        </button>
      </div>
    </Modal>
  );
}

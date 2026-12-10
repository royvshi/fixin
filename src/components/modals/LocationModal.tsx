"use client";
import { ArrowLeft, LocateFixed, Loader2, MapPin, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { locationSuggestions } from "@/data/addresses";
import { api } from "@/lib/api";
import { useDebounced } from "@/lib/hooks";
import { useLocation } from "@/store/location";
import { toast } from "@/store/ui";
import type { Address } from "@/types";

export function LocationModal({ onClose }: { onClose: () => void }) {
  const { current, saved, setCurrent } = useLocation();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Address[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [locating, setLocating] = useState(false);
  const [pending, setPending] = useState<Address | null>(null);
  const q = useDebounced(query, 250);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => input.current?.focus(), []);
  useEffect(() => {
    if (!q.trim()) return setResults(null);
    let live = true;
    setLoading(true);
    api.suggestLocations(q).then((r) => {
      if (!live) return;
      setResults(r);
      setLoading(false);
    });
    return () => {
      live = false;
    };
  }, [q]);

  const choose = (a: Address) => {
    setCurrent(a);
    toast("Location updated");
    onClose();
  };

  const locate = () => {
    if (!navigator.geolocation) return toast("Location is not supported on this device", "error");
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        setPending(await api.reverseGeocode(pos.coords.latitude, pos.coords.longitude));
        setLocating(false);
      },
      () => {
        setLocating(false);
        toast("Couldn't access your location. Search for it instead.", "error");
      },
      { timeout: 6000 }
    );
  };

  const list = results ?? [...saved, ...locationSuggestions.filter((a) => !saved.some((s) => s.id === a.id)).slice(0, 5)];

  return (
    <div className="flex min-h-[420px] flex-col">
      <div className="flex items-center gap-2 border-b border-line p-4">
        <button type="button" aria-label="Back" onClick={onClose} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full hover:bg-tile">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="relative flex-1">
          <input
            ref={input}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPending(null);
            }}
            aria-label="Search for your location"
            placeholder="Search for your location/society/apartment"
            className="h-11 w-full rounded-btn border border-line px-3 pr-9 text-sm outline-none placeholder:text-muted focus:border-primary"
          />
          {query && (
            <button type="button" aria-label="Clear" onClick={() => setQuery("")} className="absolute right-2 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-tile">
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      <button type="button" onClick={locate} disabled={locating} className="flex items-center gap-3 px-5 py-4 text-left text-sm font-semibold text-primary hover:bg-primary-soft">
        {locating ? <Loader2 className="h-5 w-5 animate-spin" /> : <LocateFixed className="h-5 w-5" />}
        {locating ? "Finding your location…" : "Use current location"}
      </button>

      {pending ? (
        <div className="mx-5 mb-5 rounded-card border border-line p-4">
          <p className="text-xs font-semibold text-success">Delivering service at</p>
          <p className="mt-1 text-lg font-bold">{pending.short}</p>
          <p className="text-sm text-muted">{pending.full}</p>
          <button type="button" onClick={() => choose(pending)} className="btn-primary mt-4 w-full">
            Confirm location
          </button>
        </div>
      ) : (
        <div className="flex-1 border-t border-line">
          {!results && <p className="px-5 pt-4 text-xs font-semibold uppercase tracking-wide text-muted">{saved.length ? "Saved & popular" : "Popular locations"}</p>}
          {loading && !results ? (
            <div className="space-y-3 p-5">
              {[0, 1, 2].map((i) => (
                <div key={i} className="skeleton h-10" />
              ))}
            </div>
          ) : list.length ? (
            <ul className="py-2">
              {list.map((a) => (
                <li key={a.id}>
                  <button type="button" onClick={() => choose(a)} className="flex w-full items-start gap-3 px-5 py-3 text-left hover:bg-tile">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-muted" />
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold">
                        {a.short}
                        {a.id === current.id && <span className="ml-2 text-xs font-medium text-success">Current</span>}
                      </span>
                      <span className="block truncate text-xs text-muted">{a.full}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="p-8 text-center text-sm text-muted">No places match “{query}”. Try a society, landmark or area name.</p>
          )}
        </div>
      )}
      <p className="border-t border-line py-3 text-center text-[11px] text-muted">
        powered by <span className="font-semibold">Maps</span>
      </p>
    </div>
  );
}

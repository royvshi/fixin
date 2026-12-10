"use client";
import { ArrowLeft, Search, SearchX, TrendingUp, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AddButton } from "@/components/ui/AddButton";
import { Price, Rating } from "@/components/ui/bits";
import { Img } from "@/components/ui/Img";
import { trendingSearches } from "@/data/trendingSearches";
import { api, type SearchResult } from "@/lib/api";
import { useDebounced } from "@/lib/hooks";
import { useUI } from "@/store/ui";

function Highlight({ text, match }: { text: string; match: string }) {
  const i = text.toLowerCase().indexOf(match.trim().toLowerCase());
  if (i < 0 || !match.trim()) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <strong className="font-bold text-ink">{text.slice(i, i + match.trim().length)}</strong>
      {text.slice(i + match.trim().length)}
    </>
  );
}

export function SearchModal({ onClose, initial = "" }: { onClose: () => void; initial?: string }) {
  const [query, setQuery] = useState(initial);
  const [result, setResult] = useState<SearchResult | null>(null);
  const [loading, setLoading] = useState(false);
  const q = useDebounced(query, 250);
  const input = useRef<HTMLInputElement>(null);
  const open = useUI((s) => s.openModal);

  useEffect(() => input.current?.focus(), []);
  useEffect(() => {
    if (!q.trim()) return setResult(null);
    let live = true;
    setLoading(true);
    api.search(q).then((r) => {
      if (!live) return;
      setResult(r);
      setLoading(false);
    });
    return () => {
      live = false;
    };
  }, [q]);

  const typing = query.trim().length > 0;
  return (
    <div className="flex h-[78vh] flex-col md:h-[70vh]">
      <div className="flex items-center gap-2 border-b border-line p-4">
        <button type="button" aria-label="Back" onClick={onClose} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full hover:bg-tile">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            ref={input}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search for services"
            placeholder="Search for services"
            className="h-11 w-full rounded-btn border border-line pl-9 pr-9 text-sm outline-none placeholder:text-muted focus:border-primary"
          />
          {query && (
            <button type="button" aria-label="Clear search" onClick={() => { setQuery(""); input.current?.focus(); }} className="absolute right-2 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-tile">
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto p-5">
        {!typing ? (
          <>
            <h3 className="text-base font-semibold">Trending searches</h3>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {trendingSearches.map((t) => (
                <button key={t} type="button" onClick={() => setQuery(t)} className="flex items-center gap-1.5 rounded-btn border border-line px-3 py-2 text-sm transition hover:border-primary hover:bg-primary-soft">
                  <TrendingUp className="h-4 w-4 text-muted" /> {t}
                </button>
              ))}
            </div>
          </>
        ) : loading && !result ? (
          <div className="space-y-4" aria-busy="true">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex gap-3">
                <div className="skeleton h-14 w-14 shrink-0" />
                <div className="flex-1 space-y-2">
                  <div className="skeleton h-3 w-2/3" />
                  <div className="skeleton h-3 w-1/3" />
                </div>
              </div>
            ))}
          </div>
        ) : result && result.services.length === 0 ? (
          <div className="flex flex-col items-center py-14 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-tile">
              <SearchX className="h-7 w-7 text-muted" />
            </span>
            <p className="mt-4 font-semibold">No results for “{query}”</p>
            <p className="mt-1 max-w-xs text-sm text-muted">Check the spelling or try a broader term like “cleaning”, “salon” or “repair”.</p>
          </div>
        ) : (
          result && (
            <>
              <ul>
                {result.keywords.map((k) => (
                  <li key={k}>
                    <button type="button" onClick={() => setQuery(k)} className="flex w-full items-center gap-3 rounded-btn px-1 py-2.5 text-left text-sm text-muted hover:bg-tile">
                      <Search className="h-4 w-4 shrink-0" />
                      <span className="truncate">
                        <Highlight text={k} match={query} />
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
              <h3 className="mb-1 mt-5 text-base font-semibold">Services</h3>
              <ul className="divide-y divide-line">
                {result.services.map((s) => (
                  <li key={s.id} className="flex items-center gap-3 py-3.5">
                    <button type="button" onClick={() => open({ type: "service", serviceId: s.id })} className="flex min-w-0 flex-1 items-center gap-3 text-left">
                      <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-tile bg-tile">
                        <Img src={s.image} alt="" sizes="56px" />
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-semibold">{s.title}</span>
                        <Rating rating={s.rating} count={s.reviews} />
                        <Price className="block" price={s.price} original={s.originalPrice} prefix={s.variants ? "Starts at" : undefined} />
                      </span>
                    </button>
                    <AddButton service={s} small />
                  </li>
                ))}
              </ul>
            </>
          )
        )}
      </div>
    </div>
  );
}

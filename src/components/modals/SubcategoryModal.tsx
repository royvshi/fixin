"use client";
import Link from "next/link";
import { Img } from "@/components/ui/Img";
import { categoryBySlug, homeTiles } from "@/data/categories";
import { categoryHref, useShell } from "@/lib/shell";

export function SubcategoryModal({ tileId, onClose }: { tileId: string; onClose: () => void }) {
  const { city } = useShell();
  const tile = homeTiles.find((t) => t.id === tileId);
  if (!tile) return null;
  const cats = tile.categorySlugs.map((s) => categoryBySlug(s)!).filter(Boolean);
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold">{tile.label}</h2>
      <div className="mt-5 grid grid-cols-3 gap-4">
        {cats.map((c) => (
          <Link key={c.id} href={categoryHref(city, c)} onClick={onClose} className="group text-center">
            <span className="relative block aspect-square overflow-hidden rounded-tile bg-tile transition group-hover:-translate-y-0.5 group-hover:shadow-lift">
              <Img src={c.image} alt="" sizes="160px" />
            </span>
            <span className="mt-2 block text-xs font-medium leading-tight md:text-sm">{c.name}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

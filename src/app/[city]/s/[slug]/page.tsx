import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CategoryPage } from "@/components/category/CategoryPage";
import { categoryBySlug } from "@/data/categories";
import { cityBySlug } from "@/data/cities";

type Props = { params: { city: string; slug: string } };

export function generateMetadata({ params }: Props): Metadata {
  const c = categoryBySlug(params.slug);
  return c ? { title: c.name, description: c.subtitle } : {};
}

export default function Page({ params }: Props) {
  if (!cityBySlug(params.city) || !categoryBySlug(params.slug)) notFound();
  return (
    <Suspense>
      <CategoryPage slug={params.slug} />
    </Suspense>
  );
}

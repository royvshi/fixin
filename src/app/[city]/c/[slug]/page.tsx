import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { TierPage } from "@/components/category/TierPage";
import { categoryBySlug } from "@/data/categories";
import { cityBySlug } from "@/data/cities";

type Props = { params: { city: string; slug: string } };

export function generateMetadata({ params }: Props): Metadata {
  const c = categoryBySlug(params.slug);
  return c ? { title: `${c.name} – choose your experience` } : {};
}

export default function Page({ params }: Props) {
  const c = categoryBySlug(params.slug);
  if (!cityBySlug(params.city) || !c) notFound();
  // tier selection only exists for categories that have tiers
  if (!c.tiers?.length) redirect(`/${params.city}/s/${c.slug}`);
  return <TierPage city={params.city} slug={c.slug} />;
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { VerticalPage } from "@/components/home/VerticalPage";
import { cityBySlug } from "@/data/cities";
import { verticalBySlug } from "@/data/verticals";

type Props = { params: { city: string; vertical: string } };

export function generateMetadata({ params }: Props): Metadata {
  const v = verticalBySlug(params.vertical);
  return v ? { title: v.headline } : {};
}

export default function Page({ params }: Props) {
  if (!cityBySlug(params.city) || !verticalBySlug(params.vertical)) notFound();
  return <VerticalPage city={params.city} slug={params.vertical} />;
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomePage } from "@/components/home/HomePage";
import { cities, cityBySlug } from "@/data/cities";

export const generateStaticParams = () => cities.map((c) => ({ city: c.slug }));

export function generateMetadata({ params }: { params: { city: string } }): Metadata {
  const city = cityBySlug(params.city);
  return city ? { title: `Home services in ${city.name}` } : {};
}

export default function CityHome({ params }: { params: { city: string } }) {
  const city = cityBySlug(params.city);
  if (!city) notFound();
  return <HomePage city={city.slug} cityName={city.name} />;
}

import type { Metadata } from "next";
import { StaticPage } from "@/components/layout/StaticPage";
import { STATIC_PAGES } from "@/data/staticPages";

export const metadata: Metadata = { title: STATIC_PAGES["anti-discrimination"].title };

export default function Page() {
  return <StaticPage slug="anti-discrimination" />;
}

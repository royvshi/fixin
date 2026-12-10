import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProfileSection } from "@/components/checkout/ProfileSection";
import { PROFILE_SECTIONS } from "@/data/profileSections";

type Props = { params: { section: string } };

export const generateStaticParams = () => Object.keys(PROFILE_SECTIONS).map((section) => ({ section }));

export function generateMetadata({ params }: Props): Metadata {
  return { title: PROFILE_SECTIONS[params.section]?.title };
}

export default function Page({ params }: Props) {
  if (!PROFILE_SECTIONS[params.section]) notFound();
  return <ProfileSection slug={params.section} />;
}

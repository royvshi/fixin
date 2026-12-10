import type { Metadata } from "next";
import { ProfileView } from "@/components/checkout/ProfileView";

export const metadata: Metadata = { title: "Profile" };

export default function ProfilePage() {
  return <ProfileView />;
}

import type { Metadata } from "next";
import { BookingsList } from "@/components/checkout/Bookings";

export const metadata: Metadata = { title: "My bookings" };

export default function Page() {
  return <BookingsList />;
}

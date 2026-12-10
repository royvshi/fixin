import type { Metadata } from "next";
import { BookingDetails } from "@/components/checkout/Bookings";

export const metadata: Metadata = { title: "Booking details" };

export default function Page({ params }: { params: { id: string } }) {
  return <BookingDetails id={params.id} />;
}

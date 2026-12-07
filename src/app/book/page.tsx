import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import BookingForm from "@/components/BookingForm";
export const metadata: Metadata = { title: "Book a session", alternates: { canonical: "/book" } };
export default function Page() { return (<><PageHeader title="Book a session" intro="Choose a service and an available time. Ritika confirms each request." /><div className="wrap max-w-2xl py-12"><BookingForm /></div></>); }

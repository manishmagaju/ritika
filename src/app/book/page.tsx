
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import BookingForm from "@/components/BookingForm";

export const metadata: Metadata = {
  title: "Book a Session with Ritika Rawal | Online Booking",
  description:
    "Book a session with Ritika Rawal for English learning, IELTS guidance, educational consultation, and professional collaboration. Submit your preferred service and available time.",
  keywords: [
    "Book a session with Ritika Rawal",
    "Ritika Rawal booking",
    "English learning consultation Nepal",
    "IELTS guidance session",
    "English speaking practice",
    "educational consultation Nepal",
    "online English session",
  ],
  alternates: {
    canonical: "/book",
  },
  openGraph: {
    title: "Book a Session with Ritika Rawal",
    description:
      "Schedule a session for English learning, IELTS guidance, and educational consultation.",
    url: "/book",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Book a Session with Ritika Rawal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Book a Session | Ritika Rawal",
    description:
      "Book your session for English learning, IELTS guidance, and educational consultation.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Page() {
  const bookingSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Book a Session with Ritika Rawal",
    description:
      "Book a session for English learning, IELTS guidance, and educational consultation.",
    url: "https://ritikarawal.com.np/book",
    mainEntity: {
      "@type": "Service",
      name: "Educational and English Learning Sessions",
      provider: {
        "@type": "Person",
        name: "Ritika Rawal",
        url: "https://ritikarawal.com.np",
      },
      areaServed: {
        "@type": "Country",
        name: "Nepal",
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(bookingSchema).replace(/</g, "\\u003c"),
        }}
      />

      <PageHeader
        title="Book a Session"
        intro="Looking for guidance in English learning, IELTS preparation, or educational development? Book a session with Ritika Rawal. Choose your preferred service and available time. Each booking request is reviewed and confirmed personally."
      />

      <section
        className="wrap max-w-2xl py-12"
        aria-label="Session booking"
      >
        <div className="mb-8">
          <h2 className="mb-2 text-2xl font-semibold">
            Schedule Your Session
          </h2>
          <p className="text-slate-600">
            Complete the booking form with your details, preferred
            service, and suitable time. You will receive confirmation
            after your request has been reviewed.
          </p>
        </div>

        <BookingForm />

        <p className="mt-6 text-sm text-slate-500">
          Please ensure your contact information is accurate so
          Ritika can reach you regarding your booking.
        </p>
      </section>
    </>
  );
}

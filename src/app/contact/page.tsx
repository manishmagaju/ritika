
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import { getSettings } from "@/lib/content";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Contact Ritika Rawal | English Learning & Collaboration",
  description:
    "Get in touch with Ritika Rawal for English learning, IELTS guidance, educational support, speaking opportunities, and professional collaborations in Nepal.",
  keywords: [
    "Contact Ritika Rawal",
    "English educator Nepal",
    "IELTS guidance Nepal",
    "English learning support",
    "educational collaboration Nepal",
    "Ritika Rawal contact",
  ],
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Ritika Rawal | Get in Touch",
    description:
      "Have questions about English learning, IELTS, education, or collaboration? Contact Ritika Rawal.",
    url: "/contact",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Contact Ritika Rawal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Ritika Rawal",
    description:
      "Connect with Ritika Rawal for English learning, IELTS, and educational collaborations.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function Page() {
  const s = await getSettings();

  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Ritika Rawal",
    description:
      "Contact Ritika Rawal for English learning, IELTS guidance, and educational collaborations.",
    url: "https://ritikarawal.com.np/contact",
    mainEntity: {
      "@type": "Person",
      name: "Ritika Rawal",
      email: s.contactEmail || undefined,
      telephone: s.contactPhone || undefined,
      address: s.location
        ? {
            "@type": "PostalAddress",
            addressLocality: s.location,
            addressCountry: "NP",
          }
        : undefined,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(contactSchema).replace(/</g, "\\u003c"),
        }}
      />

      <PageHeader
        title="Contact"
        intro="Have questions about English learning, IELTS preparation, educational opportunities, or collaboration? Get in touch with Ritika Rawal."
      />

      <section
        className="wrap grid gap-12 py-12 lg:grid-cols-[1.4fr_1fr]"
        aria-label="Contact information and contact form"
      >
        <div>
          <h2 className="mb-2 text-2xl font-semibold">
            Send a Message
          </h2>
          <p className="mb-6 text-slate-600">
            Fill out the form below. Share your questions or requirements,
            and get in touch.
          </p>
          <ContactForm />
        </div>

        <aside className="space-y-5 text-slate-700">
          <div>
            <h2 className="mb-3 text-2xl font-semibold">
              Contact Information
            </h2>
            <p className="text-slate-600">
              Prefer contacting directly? Use the following details.
            </p>
          </div>

          {s.contactEmail && (
            <div>
              <h3 className="font-semibold">Email</h3>
              <a
                className="text-royal hover:underline"
                href={`mailto:${s.contactEmail}`}
              >
                {s.contactEmail}
              </a>
            </div>
          )}

          {s.contactPhone && (
            <div>
              <h3 className="font-semibold">Phone</h3>
              <a
                className="text-royal hover:underline"
                href={`tel:${s.contactPhone.replace(/[^\d+]/g, "")}`}
              >
                {s.contactPhone}
              </a>
            </div>
          )}

          {s.location && (
            <div>
              <h3 className="font-semibold">Location</h3>
              <p>{s.location}</p>
            </div>
          )}

          {s.whatsapp && (
            <div>
              <h3 className="font-semibold">WhatsApp</h3>
              <a
                className="btn-ghost mt-2 inline-flex"
                href={`https://wa.me/${s.whatsapp.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact Ritika Rawal on WhatsApp"
              >
                Message on WhatsApp
              </a>
            </div>
          )}
        </aside>
      </section>
    </>
  );
}

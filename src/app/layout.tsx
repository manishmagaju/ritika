
import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/fraunces";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "./globals.css";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getProfile, getSettings } from "@/lib/content";
import { siteUrl } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  const url = siteUrl();

  return {
    metadataBase: new URL(url),

    title: {
      default: s.seoTitle || "Ritika Rawal | English Language Educator",
      template: "%s | Ritika Rawal",
    },

    description:
      s.seoDescription ||
      "Ritika Rawal is an English language educator in Nepal, helping students develop strong English foundations, grammar, and communication skills.",

    keywords: [
      "Ritika Rawal",
      "Ritika Rawal English Teacher",
      "English Teacher in Nepal",
      "English Language Educator",
      "English Educator in Bhaktapur",
      "English Grammar Lessons",
      "English Foundation",
      "Spoken English",
      "IELTS Preparation Nepal",
    ],

    authors: [{ name: "Ritika Rawal" }],

    alternates: {
      canonical: "/",
    },

    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: "Ritika Rawal",
      title: s.seoTitle || "Ritika Rawal | English Language Educator",
      description: s.seoDescription,
      url,
    },

    twitter: {
      card: "summary_large_image",
      title: s.seoTitle || "Ritika Rawal | English Language Educator",
      description: s.seoDescription,
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const p = await getProfile();

  // Person Schema
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteUrl()}/#person`,

    name: p.name || "Ritika Rawal",
    url: siteUrl(),

    jobTitle: "English Language Educator",

    description:
      "Ritika Rawal is an English educator, entrepreneur, IELTS mentor and co-founder of NewaNext.",

    worksFor: [
      {
        "@type": "EducationalOrganization",
        name: "Proxima International Academy",
      },
      {
        "@type": "Organization",
        name: "NewaNext",
        url: "https://newanext.com.np/",
      },
    ],

    address: {
      "@type": "PostalAddress",
      addressLocality: "Bhaktapur",
      addressCountry: "NP",
    },

    sameAs: (p.socials ?? [])
      .map((x) => x.url)
      .filter(Boolean),
  };

  return (
    <html lang="en">
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:p-3"
        >
          Skip to content
        </a>

        <Header />

        <main id="main">{children}</main>

        <Footer />

        {/* Person Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personSchema).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}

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
  return {
    metadataBase: new URL(siteUrl()), title: { default: s.seoTitle, template: "%s | Ritika Rawal" }, description: s.seoDescription,
    keywords: ["Ritika Rawal", "English teacher in Nepal", "English educator in Bhaktapur", "IELTS mentor in Nepal", "IELTS preparation in Bhaktapur", "English grammar lessons", "Spoken English classes"],
    alternates: { canonical: "/" },
    openGraph: { type: "website", siteName: "Ritika Rawal", title: s.seoTitle, description: s.seoDescription, url: siteUrl() },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const p = await getProfile();
  const ld = { "@context": "https://schema.org", "@type": "Person", name: p.name, url: siteUrl(), jobTitle: "English Educator",
    worksFor: [{ "@type": "EducationalOrganization", name: "Proxima International Academy" }, { "@type": "Organization", name: "NewaNext", url: "https://newanext.com.np" }],
    address: { "@type": "PostalAddress", addressLocality: "Bhaktapur", addressCountry: "NP" }, sameAs: p.socials.map((x) => x.url) };
  return (
    <html lang="en">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:p-3">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </body>
    </html>
  );
}

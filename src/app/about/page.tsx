
import type { Metadata } from "next";

import PageHeader from "@/components/PageHeader";
import Timeline from "@/components/Timeline";
import { getProfile } from "@/lib/content";

export const revalidate = 60;

const SITE_URL = "https://ritikarawal.com.np";

export const metadata: Metadata = {
  title: "About Ritika Rawal | Educator & Entrepreneur",
  description:
    "Learn about Ritika Rawal, her professional journey, teaching philosophy, education, entrepreneurship, vision and role as co-founder of NewaNext.",
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
  openGraph: {
    title: "About Ritika Rawal | Professional Journey",
    description:
      "Explore Ritika Rawal's background, teaching philosophy, professional journey and future vision.",
    url: `${SITE_URL}/about`,
    type: "profile",
  },
};

const Block = ({
  title,
  text,
}: {
  title: string;
  text?: string;
}) =>
  text ? (
    <section className="py-6" aria-label={title}>
      <h2 className="mb-3 text-2xl font-semibold">
        {title}
      </h2>

      {text.split(/\n\n+/).map((paragraph, index) => (
        <p
          key={index}
          className="mb-4 max-w-2xl leading-relaxed text-slate-700"
        >
          {paragraph}
        </p>
      ))}
    </section>
  ) : null;

export default async function About() {
  const p = await getProfile();

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: p.name,
    url: SITE_URL,
    description: p.bio || p.tagline,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/about`,
    },
    knowsAbout: [
      "English Language Education",
      "Teaching",
      "IELTS Preparation",
      "Entrepreneurship",
      "Technology and Innovation",
    ],
  };

  return (
    <>
      {/* Person structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personSchema).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      <main>
        <PageHeader
          title={`About ${p.name}`}
          intro={p.tagline}
        />

        <div className="wrap py-12">
          {/* Introduction */}
          <Block
            title={`Who is ${p.name}?`}
            text={p.bio}
          />

          {/* Teaching Philosophy */}
          <Block
            title="Teaching philosophy"
            text={p.philosophy}
          />

          {/* Future Vision */}
          <Block
            title="Future vision"
            text={p.vision}
          />

          {/* Professional Journey */}
          <section
            className="py-6"
            aria-labelledby="journey-heading"
          >
            <h2
              id="journey-heading"
              className="mb-6 text-2xl font-semibold"
            >
              Professional journey
            </h2>

            <Timeline items={p.timeline} />
          </section>

          {/* Professional Roles */}
          <section
            className="py-6"
            aria-labelledby="roles-heading"
          >
            <h2
              id="roles-heading"
              className="mb-3 text-2xl font-semibold"
            >
              Professional roles and expertise
            </h2>

            <ul className="flex flex-wrap gap-2">
              {p.roles.map((role) => (
                <li
                  key={role}
                  className="rounded-full border border-slate-300 bg-white px-4 py-1.5 text-sm"
                >
                  {role}
                </li>
              ))}
            </ul>
          </section>

          {/* CV Download */}
          {p.cvUrl && (
            <section className="py-6">
              <h2 className="mb-3 text-2xl font-semibold">
                Curriculum Vitae
              </h2>

              <a
                href={p.cvUrl}
                className="btn-primary mt-2 inline-block"
                target="_blank"
                rel="noopener noreferrer"
              >
                Download CV
              </a>
            </section>
          )}
        </div>
      </main>
    </>
  );
}

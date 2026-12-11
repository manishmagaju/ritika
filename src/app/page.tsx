
import type { Metadata } from "next";
import Link from "next/link";

import Hero from "@/components/Hero";
import IdentityCards from "@/components/IdentityCards";
import Timeline from "@/components/Timeline";

import { getProfile } from "@/lib/content";
import { connectDB, dbConfigured } from "@/lib/db";
import { BlogPost, Testimonial } from "@/models";
import { fmtDate, plain } from "@/lib/utils";

export const revalidate = 60;

// Homepage metadata
export const metadata: Metadata = {
  title: "Ritika Rawal | Personal Portfolio & Professional Profile",
  description:
    "Explore Ritika Rawal's official portfolio, professional journey, education, skills, achievements, English language education, mentorship and projects.",
  alternates: {
    canonical: "https://ritikarawal.com.np/",
  },
  openGraph: {
    title: "Ritika Rawal | Personal Portfolio",
    description:
      "Discover Ritika Rawal's professional journey, education, skills, achievements and projects.",
    url: "https://ritikarawal.com.np/",
    type: "profile",
  },
};

// Dynamic homepage data
async function load() {
  if (!dbConfigured()) {
    return { posts: [], quotes: [] };
  }

  try {
    await connectDB();

    const [posts, quotes] = await Promise.all([
      BlogPost.find({ status: "published" })
        .sort({ publishedAt: -1 })
        .limit(3)
        .lean(),

      Testimonial.find({
        published: true,
        authorised: true,
      })
        .limit(3)
        .lean(),
    ]);

    return plain({ posts, quotes });
  } catch (error) {
    console.error("Homepage data loading failed:", error);

    return { posts: [], quotes: [] };
  }
}

// Main areas of the website
const AREAS = [
  [
    "English language education",
    "Grammar, vocabulary, reading, writing and spoken English.",
    "/english",
  ],
  [
    "IELTS preparation",
    "Practice tools and mentorship for the four IELTS modules.",
    "/ielts",
  ],
  [
    "Personal mentorship",
    "One-to-one guidance on learning plans and goals.",
    "/book",
  ],
  [
    "Entrepreneurship",
    "Planning, operations and execution of new ideas.",
    "/entrepreneurship",
  ],
  [
    "Technology and innovation",
    "Education meets technology through NewaNext.",
    "/newanext",
  ],
];

export default async function Home() {
  const p = await getProfile();
  const { posts, quotes } = await load();

  // Person structured data
  // Add only verified personal details here.
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Ritika Rawal",
    url: "https://ritikarawal.com.np/",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://ritikarawal.com.np/",
    },
    description:
      "Official personal portfolio of Ritika Rawal, featuring her professional journey, education, skills and projects.",
    knowsAbout: [
      "English Language Education",
      "IELTS Preparation",
      "Personal Mentorship",
      "Entrepreneurship",
      "Technology and Innovation",
    ],
    sameAs: [],
  };

  return (
    <>
      {/* Structured data for search engines */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personSchema).replace(/</g, "\\u003c"),
        }}
      />

      <main>
        {/* Hero and primary identity */}
        <section aria-label="Ritika Rawal introduction">
          <Hero p={p} />
        </section>

        {/* Professional identity */}
        <section
          className="wrap py-12"
          aria-labelledby="identity-heading"
        >
          <h2
            id="identity-heading"
            className="mb-8 text-2xl font-semibold sm:text-3xl"
          >
            Three roles, one direction
          </h2>

          <IdentityCards />
        </section>

        {/* Career and professional journey */}
        <section
          className="wrap py-12"
          aria-labelledby="journey-heading"
        >
          <h2
            id="journey-heading"
            className="mb-8 text-2xl font-semibold sm:text-3xl"
          >
            Professional journey
          </h2>

          <Timeline items={p.timeline} />
        </section>

        {/* Website services and learning areas */}
        <section
          className="wrap py-12"
          aria-labelledby="areas-heading"
        >
          <h2
            id="areas-heading"
            className="mb-8 text-2xl font-semibold sm:text-3xl"
          >
            What you can do here
          </h2>

          <div className="grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-3">
            {AREAS.map(([title, description, href]) => (
              <Link
                key={title}
                href={href}
                className="bg-white p-6 transition-colors hover:bg-paper"
              >
                <h3 className="text-lg font-semibold">
                  {title}
                </h3>

                <p className="mt-2 text-sm text-slate-600">
                  {description}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Company and entrepreneurship */}
        <section
          className="wrap py-12"
          aria-labelledby="company-heading"
        >
          <div className="rounded-2xl bg-navy p-8 text-white sm:p-12">
            <h2
              id="company-heading"
              className="text-2xl font-semibold text-white sm:text-3xl"
            >
              NewaNext, the company she co-founded
            </h2>

            <p className="mt-4 max-w-2xl text-slate-300">
              A technology company building and executing digital
              initiatives. NewaNext is a separate company from this
              personal website.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/newanext"
                className="btn bg-white text-navy hover:bg-gold"
              >
                Ritika&apos;s role
              </Link>

              <a
                href="https://newanext.com.np"
                target="_blank"
                rel="noopener noreferrer"
                className="btn border border-white/30 text-white hover:bg-white/10"
              >
                Visit NewaNext
              </a>
            </div>
          </div>
        </section>

        {/* Latest published articles */}
        {posts.length > 0 && (
          <section
            className="wrap py-12"
            aria-labelledby="articles-heading"
          >
            <h2
              id="articles-heading"
              className="mb-8 text-2xl font-semibold sm:text-3xl"
            >
              Latest articles
            </h2>

            <div className="grid gap-5 md:grid-cols-3">
              {posts.map((post: any) => (
                <article
                  key={post.slug}
                  className="rounded-xl border border-slate-200 bg-white hover:border-royal"
                >
                  <Link
                    href={`/blog/${post.slug}`}
                    className="block p-6"
                  >
                    <p className="text-sm text-muted">
                      {fmtDate(post.publishedAt)}
                      {post.readingMinutes
                        ? ` · ${post.readingMinutes} min read`
                        : ""}
                    </p>

                    <h3 className="mt-2 text-lg font-semibold">
                      {post.title}
                    </h3>

                    <p className="mt-2 text-sm text-slate-600">
                      {post.excerpt}
                    </p>
                  </Link>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Testimonials */}
        {quotes.length > 0 && (
          <section
            className="wrap py-12"
            aria-labelledby="testimonials-heading"
          >
            <h2
              id="testimonials-heading"
              className="mb-8 text-2xl font-semibold sm:text-3xl"
            >
              Kind words
            </h2>

            <div className="grid gap-5 md:grid-cols-3">
              {quotes.map((quote: any) => (
                <blockquote
                  key={quote._id.toString()}
                  className="rounded-xl border border-slate-200 bg-white p-6"
                >
                  <p className="font-serif text-lg">
                    “{quote.quote}”
                  </p>

                  <footer className="mt-3 text-sm text-muted">
                    {quote.author}
                    {quote.context
                      ? `, ${quote.context}`
                      : ""}
                  </footer>
                </blockquote>
              ))}
            </div>
          </section>
        )}

        {/* Contact and booking */}
        <section
          className="wrap py-16 text-center"
          aria-labelledby="contact-heading"
        >
          <h2
            id="contact-heading"
            className="text-3xl font-semibold sm:text-4xl"
          >
            Let&apos;s learn, grow and build together.
          </h2>

          <div className="mt-8 flex justify-center gap-3">
            <Link
              href="/contact"
              className="btn-primary"
            >
              Get in touch
            </Link>

            <Link
              href="/book"
              className="btn-ghost"
            >
              Book a session
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}

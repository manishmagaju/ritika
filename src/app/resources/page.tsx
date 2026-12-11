
import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { connectDB, dbConfigured } from "@/lib/db";
import { LearningMaterial } from "@/models";
import { plain } from "@/lib/utils";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Free Learning Resources & Study Materials | Ritika Rawal",
  description:
    "Explore learning resources, study materials and educational links shared by Ritika Rawal. Find useful resources to support English learning and personal development.",
  alternates: {
    canonical: "/resources",
  },
  openGraph: {
    title: "Free Learning Resources & Study Materials | Ritika Rawal",
    description:
      "Explore useful learning resources and educational materials shared by Ritika Rawal.",
    url: "https://ritikarawal.com.np/resources",
    siteName: "Ritika Rawal",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Free Learning Resources | Ritika Rawal",
    description:
      "Explore useful learning resources and educational materials.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

type Resource = {
  _id: string;
  title: string;
  url: string;
  kind: string;
};

async function getResources(): Promise<Resource[]> {
  if (!dbConfigured()) {
    return [];
  }

  try {
    await connectDB();

    const items = await LearningMaterial.find({
      published: true,
    })
      .sort({ createdAt: -1 })
      .lean();

    // Convert MongoDB documents into plain serializable objects.
    const serializedItems = plain(items) as unknown as Record<
      string,
      unknown
    >[];

    // Map the data into the Resource type.
    return serializedItems
      .map((item) => ({
        _id: String(item._id ?? ""),
        title: String(item.title ?? ""),
        url: String(item.url ?? ""),
        kind: String(item.kind ?? "General"),
      }))
      .filter((item) => item.title && item.url);
  } catch (error) {
    console.error("Failed to load learning resources:", error);
    return [];
  }
}

// Allow only valid HTTP and HTTPS external links.
function getSafeUrl(value: string): string | null {
  try {
    const url = new URL(value);

    if (url.protocol !== "https:" && url.protocol !== "http:") {
      return null;
    }

    return url.toString();
  } catch {
    return null;
  }
}

export default async function ResourcesPage() {
  const items = await getResources();

  const categories = Array.from(
    new Set(items.map((item) => item.kind))
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Free Learning Resources",
    description:
      "A collection of educational resources and learning materials shared by Ritika Rawal.",
    url: "https://ritikarawal.com.np/resources",
    isPartOf: {
      "@type": "WebSite",
      name: "Ritika Rawal",
      url: "https://ritikarawal.com.np",
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: items
        .map((item, index) => {
          const safeUrl = getSafeUrl(item.url);

          if (!safeUrl) return null;

          return {
            "@type": "ListItem",
            position: index + 1,
            name: item.title,
            url: safeUrl,
          };
        })
        .filter(Boolean),
    },
  };

  return (
    <>
      <PageHeader
        title="Learning Resources"
        intro="Explore useful learning materials, educational resources and external references to support your learning journey."
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <main className="wrap py-12">
        {/* Introduction */}
        <section className="mb-10 max-w-3xl">
          <span className="text-sm font-semibold uppercase tracking-wider text-royal">
            Learning Library
          </span>

          <h2 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">
            Explore learning materials
          </h2>

          <p className="mt-4 leading-7 text-muted">
            Find helpful educational resources collected to make learning
            easier and more accessible. Browse the available materials
            and choose the resources that match your learning needs.
          </p>
        </section>

        {/* Resource Statistics */}
        <section
          className="mb-10 grid gap-4 sm:grid-cols-2"
          aria-label="Resource statistics"
        >
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-muted">Published resources</p>
            <p className="mt-2 text-3xl font-bold text-royal">
              {items.length}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-muted">Resource categories</p>
            <p className="mt-2 text-3xl font-bold text-royal">
              {categories.length}
            </p>
          </div>
        </section>

        {/* Categories */}
        {categories.length > 0 && (
          <section className="mb-10">
            <h2 className="mb-4 text-xl font-semibold text-slate-900">
              Browse by category
            </h2>

            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <span
                  key={category}
                  className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700"
                >
                  {category}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Resources List */}
        <section>
          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-slate-900">
              Available Resources
            </h2>

            <p className="mt-2 text-sm text-muted">
              Explore the published materials below.
            </p>
          </div>

          {items.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2">
              {items.map((item) => {
                const safeUrl = getSafeUrl(item.url);

                if (!safeUrl) return null;

                return (
                  <article
                    key={item._id}
                    className="rounded-xl border border-slate-200 bg-white p-6 transition hover:border-royal"
                  >
                    <span className="text-xs font-semibold uppercase tracking-wide text-royal">
                      {item.kind}
                    </span>

                    <h3 className="mt-3 text-lg font-semibold text-slate-900">
                      {item.title}
                    </h3>

                    <a
                      href={safeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-royal hover:underline"
                    >
                      Explore resource
                      <span aria-hidden="true">↗</span>
                    </a>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center">
              <h3 className="text-lg font-semibold text-slate-900">
                Resources coming soon
              </h3>

              <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-muted">
                Learning materials are being prepared. Please check
                back soon for new educational resources.
              </p>
            </div>
          )}
        </section>

        {/* Internal Links */}
        <section className="mt-14 rounded-xl border-t-4 border-t-gold bg-slate-50 p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-slate-900">
            Continue your learning journey
          </h2>

          <p className="mt-2 text-muted">
            Explore more learning opportunities and educational
            guidance.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/english" className="btn-primary">
              English Learning
            </Link>

            <Link href="/ielts" className="btn-ghost">
              IELTS Preparation
            </Link>

            <Link href="/about" className="btn-ghost">
              About Ritika
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}

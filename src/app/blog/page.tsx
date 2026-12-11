
import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { connectDB, dbConfigured } from "@/lib/db";
import { BlogPost } from "@/models";
import { fmtDate, plain } from "@/lib/utils";

export const dynamic = "force-dynamic";

const SITE_URL = "https://ritikarawal.com.np";
const BLOG_URL = `${SITE_URL}/blog`;

const PER = 9;

const CATS = [
  "English Grammar",
  "Spoken English",
  "IELTS Preparation",
  "English Vocabulary",
  "Communication Skills",
  "Education",
  "Entrepreneurship",
  "Technology",
  "Personal Growth",
  "Study Abroad",
];

type SearchParams = {
  q?: string;
  cat?: string;
  page?: string;
};

type BlogCard = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: Date | string;
  featured?: boolean;
};

type BlogPageProps = {
  searchParams: Promise<SearchParams>;
};

// SEO metadata
export async function generateMetadata({
  searchParams,
}: BlogPageProps): Promise<Metadata> {
  const params = await searchParams;

  const query = params.q?.trim();
  const category = CATS.includes(params.cat ?? "")
    ? params.cat
    : undefined;

  const page = Math.max(1, Number(params.page) || 1);

  const hasFilters = Boolean(query || category);

  const title = category
    ? `${category} Articles | Ritika Rawal`
    : "English, IELTS, Education & Entrepreneurship Blog | Ritika Rawal";

  const description = category
    ? `Explore articles about ${category.toLowerCase()}, learning tips and practical guidance from Ritika Rawal.`
    : "Read articles on English grammar, spoken English, IELTS preparation, education, entrepreneurship, technology and personal growth by Ritika Rawal.";

  return {
    title,
    description,
    alternates: {
      canonical: hasFilters
        ? "/blog"
        : page > 1
          ? `/blog?page=${page}`
          : "/blog",
    },
    robots: {
      index: !hasFilters,
      follow: true,
    },
    openGraph: {
      title,
      description,
      url: BLOG_URL,
      siteName: "Ritika Rawal",
      type: "website",
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}

// Fetch published blog posts
async function getBlogPosts(
  query: string,
  category: string | undefined,
  page: number
): Promise<{ posts: BlogCard[]; total: number }> {
  if (!dbConfigured()) {
    return { posts: [], total: 0 };
  }

  try {
    await connectDB();

    const filter: Record<string, unknown> = {
      status: "published",
    };

    if (category) {
      filter.category = category;
    }

    if (query) {
      const safeQuery = query
        .slice(0, 60)
        .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      filter.$or = [
        { title: { $regex: safeQuery, $options: "i" } },
        { excerpt: { $regex: safeQuery, $options: "i" } },
      ];
    }

    const [rawPosts, total] = await Promise.all([
      BlogPost.find(filter)
        .sort({ featured: -1, publishedAt: -1 })
        .skip((page - 1) * PER)
        .limit(PER)
        .lean(),

      BlogPost.countDocuments(filter),
    ]);

    const posts = plain(rawPosts) as unknown as BlogCard[];

    return {
      posts,
      total,
    };
  } catch (error) {
    console.error("Failed to load blog posts:", error);

    return {
      posts: [],
      total: 0,
    };
  }
}

export default async function Blog({ searchParams }: BlogPageProps) {
  const params = await searchParams;

  const query = (params.q ?? "").trim().slice(0, 60);

  const category = CATS.includes(params.cat ?? "")
    ? params.cat
    : undefined;

  const page = Math.max(1, Number(params.page) || 1);

  const { posts, total } = await getBlogPosts(
    query,
    category,
    page
  );

  const totalPages = Math.ceil(total / PER);

  // Preserve filters when navigating pagination/category links.
  function buildQuery(
    updates: Partial<SearchParams>
  ): string {
    const values = {
      q: query,
      cat: category,
      page: String(page),
      ...updates,
    };

    const search = new URLSearchParams();

    if (values.q) search.set("q", values.q);
    if (values.cat) search.set("cat", values.cat);
    if (values.page && values.page !== "1") {
      search.set("page", values.page);
    }

    const result = search.toString();

    return result ? `/blog?${result}` : "/blog";
  }

  // Collection structured data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Ritika Rawal Blog",
    description:
      "Articles on English learning, IELTS preparation, education, entrepreneurship and personal growth.",
    url: BLOG_URL,
    publisher: {
      "@type": "Person",
      name: "Ritika Rawal",
      url: SITE_URL,
    },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      url: `${BLOG_URL}/${post.slug}`,
      datePublished: post.publishedAt,
      articleSection: post.category,
    })),
  };

  return (
    <>
      <PageHeader
        title="Blog"
        intro="Explore articles on English learning, IELTS preparation, education, entrepreneurship, technology and personal growth."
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
            Articles & Insights
          </span>

          <h2 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">
            Learn, explore and grow
          </h2>

          <p className="mt-4 leading-7 text-muted">
            Discover practical articles, learning tips and helpful
            insights covering English language skills, IELTS,
            education, business and technology.
          </p>
        </section>

        {/* Search */}
        <section className="mb-8">
          <form
            action="/blog"
            method="GET"
            role="search"
            className="flex flex-col gap-3 sm:flex-row"
          >
            <input
              type="search"
              name="q"
              defaultValue={query}
              maxLength={60}
              placeholder="Search articles..."
              aria-label="Search blog articles"
              className="field w-full max-w-md"
            />

            {category && (
              <input
                type="hidden"
                name="cat"
                value={category}
              />
            )}

            <button type="submit" className="btn-primary">
              Search Articles
            </button>

            {(query || category) && (
              <Link href="/blog" className="btn-ghost">
                Clear Filters
              </Link>
            )}
          </form>
        </section>

        {/* Categories */}
        <section className="mb-10">
          <h2 className="mb-4 text-lg font-semibold text-slate-900">
            Explore by category
          </h2>

          <nav
            aria-label="Blog categories"
            className="flex flex-wrap gap-2"
          >
            {CATS.map((cat) => {
              const active = category === cat;

              return (
                <Link
                  key={cat}
                  href={buildQuery({
                    cat: active ? undefined : cat,
                    page: "1",
                  })}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-full border px-3.5 py-2 text-sm transition ${
                    active
                      ? "border-navy bg-navy text-white"
                      : "border-slate-300 bg-white text-slate-700 hover:border-royal hover:text-royal"
                  }`}
                >
                  {cat}
                </Link>
              );
            })}
          </nav>
        </section>

        {/* Results heading */}
        <section>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">
                {category ? `${category} Articles` : "Latest Articles"}
              </h2>

              <p className="mt-2 text-sm text-muted">
                {total} {total === 1 ? "article" : "articles"} found
                {query ? ` for "${query}"` : ""}
              </p>
            </div>
          </div>

          {/* Blog cards */}
          {posts.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <article
                  key={post.slug}
                  className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6 transition hover:border-royal"
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
                    <span className="font-semibold text-royal">
                      {post.category}
                    </span>

                    <span aria-hidden="true">·</span>

                    <time
                      dateTime={
                        new Date(post.publishedAt).toISOString()
                      }
                    >
                      {fmtDate(post.publishedAt)}
                    </time>
                  </div>

                  {post.featured && (
                    <span className="mt-3 w-fit rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
                      Featured Article
                    </span>
                  )}

                  <h3 className="mt-3 text-lg font-semibold leading-snug text-slate-900">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="hover:text-royal"
                    >
                      {post.title}
                    </Link>
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">
                    {post.excerpt}
                  </p>

                  <Link
                    href={`/blog/${post.slug}`}
                    className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-semibold text-royal hover:underline"
                    aria-label={`Read ${post.title}`}
                  >
                    Read Article
                    <span aria-hidden="true">→</span>
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center">
              <h3 className="text-lg font-semibold text-slate-900">
                No articles found
              </h3>

              <p className="mt-2 text-sm text-muted">
                Try another search term or explore a different
                category.
              </p>

              <Link href="/blog" className="btn-primary mt-5 inline-flex">
                View All Articles
              </Link>
            </div>
          )}
        </section>

        {/* Pagination */}
        {totalPages > 1 && (
          <nav
            className="mt-12 flex flex-wrap items-center justify-center gap-2"
            aria-label="Blog pagination"
          >
            {page > 1 && (
              <Link
                href={buildQuery({ page: String(page - 1) })}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm hover:border-royal"
              >
                ← Previous
              </Link>
            )}

            {Array.from({ length: totalPages }, (_, index) => {
              const pageNumber = index + 1;

              return (
                <Link
                  key={pageNumber}
                  href={buildQuery({ page: String(pageNumber) })}
                  aria-current={
                    page === pageNumber ? "page" : undefined
                  }
                  className={`rounded-lg border px-4 py-2 text-sm ${
                    page === pageNumber
                      ? "border-navy bg-navy text-white"
                      : "border-slate-300 bg-white hover:border-royal"
                  }`}
                >
                  {pageNumber}
                </Link>
              );
            })}

            {page < totalPages && (
              <Link
                href={buildQuery({ page: String(page + 1) })}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm hover:border-royal"
              >
                Next →
              </Link>
            )}
          </nav>
        )}

        {/* Internal links */}
        <section className="mt-16 rounded-xl border-t-4 border-t-gold bg-slate-50 p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-slate-900">
            Explore more from Ritika Rawal
          </h2>

          <p className="mt-2 text-sm leading-6 text-muted">
            Discover English learning resources, IELTS guidance and
            more about Ritika's work and professional journey.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/english" className="btn-primary">
              English Learning
            </Link>

            <Link href="/ielts" className="btn-ghost">
              IELTS Preparation
            </Link>

            <Link href="/entrepreneurship" className="btn-ghost">
              Entrepreneurship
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

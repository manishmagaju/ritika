import Link from "next/link";
import Hero from "@/components/Hero";
import IdentityCards from "@/components/IdentityCards";
import Timeline from "@/components/Timeline";
import { getProfile } from "@/lib/content";
import { connectDB, dbConfigured } from "@/lib/db";
import { BlogPost, Testimonial } from "@/models";
import { fmtDate, plain } from "@/lib/utils";

export const revalidate = 60;

async function load() {
  if (!dbConfigured()) return { posts: [], quotes: [] };
  try {
    await connectDB();
    const [posts, quotes] = await Promise.all([
      BlogPost.find({ status: "published" }).sort({ publishedAt: -1 }).limit(3).lean(),
      Testimonial.find({ published: true, authorised: true }).limit(3).lean(),
    ]);
    return plain({ posts, quotes });
  } catch { return { posts: [], quotes: [] }; }
}

const AREAS = [
  ["English language education", "Grammar, vocabulary, reading, writing and spoken English.", "/english"],
  ["IELTS preparation", "Practice tools and mentorship for the four IELTS modules.", "/ielts"],
  ["Personal mentorship", "One-to-one guidance on learning plans and goals.", "/book"],
  ["Entrepreneurship", "Planning, operations and execution of new ideas.", "/entrepreneurship"],
  ["Technology and innovation", "Education meets technology through NewaNext.", "/newanext"],
];

export default async function Home() {
  const p = await getProfile();
  const { posts, quotes } = await load();
  return (
    <>
      <Hero p={p} />
      <section className="wrap py-12"><h2 className="mb-8 text-2xl font-semibold sm:text-3xl">Three roles, one direction</h2><IdentityCards /></section>

      <section className="wrap py-12">
        <h2 className="mb-8 text-2xl font-semibold sm:text-3xl">Professional journey</h2>
        <Timeline items={p.timeline} />
      </section>

      <section className="wrap py-12">
        <h2 className="mb-8 text-2xl font-semibold sm:text-3xl">What you can do here</h2>
        <div className="grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-3">
          {AREAS.map(([t, d, h]) => (
            <Link key={t} href={h} className="bg-white p-6 transition-colors hover:bg-paper">
              <h3 className="text-lg font-semibold">{t}</h3><p className="mt-2 text-sm text-slate-600">{d}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap py-12">
        <div className="rounded-2xl bg-navy p-8 text-white sm:p-12">
          <h2 className="text-2xl font-semibold text-white sm:text-3xl">NewaNext, the company she co-founded</h2>
          <p className="mt-4 max-w-2xl text-slate-300">A technology company building and executing digital initiatives. NewaNext is a separate company from this personal website.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/newanext" className="btn bg-white text-navy hover:bg-gold">Ritika&apos;s role</Link>
            <a href="https://newanext.com.np" target="_blank" rel="noopener noreferrer" className="btn border border-white/30 text-white hover:bg-white/10">Visit newanext.com.np</a>
          </div>
        </div>
      </section>

      {posts.length > 0 && (
        <section className="wrap py-12">
          <h2 className="mb-8 text-2xl font-semibold sm:text-3xl">Latest articles</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {posts.map((b: any) => (
              <Link key={b.slug} href={`/blog/${b.slug}`} className="rounded-xl border border-slate-200 bg-white p-6 hover:border-royal">
                <p className="text-sm text-muted">{fmtDate(b.publishedAt)}{b.readingMinutes ? ` · ${b.readingMinutes} min read` : ""}</p>
                <h3 className="mt-2 text-lg font-semibold">{b.title}</h3><p className="mt-2 text-sm text-slate-600">{b.excerpt}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {quotes.length > 0 && (
        <section className="wrap py-12">
          <h2 className="mb-8 text-2xl font-semibold sm:text-3xl">Kind words</h2>
          <div className="grid gap-5 md:grid-cols-3">{quotes.map((q: any) => (
            <blockquote key={q._id} className="rounded-xl border border-slate-200 bg-white p-6"><p className="font-serif text-lg">“{q.quote}”</p><footer className="mt-3 text-sm text-muted">{q.author}{q.context ? `, ${q.context}` : ""}</footer></blockquote>
          ))}</div>
        </section>
      )}

      <section className="wrap py-16 text-center">
        <h2 className="text-3xl font-semibold sm:text-4xl">Let&apos;s learn, grow and build together.</h2>
        <div className="mt-8 flex justify-center gap-3"><Link href="/contact" className="btn-primary">Get in touch</Link><Link href="/book" className="btn-ghost">Book a session</Link></div>
      </section>
    </>
  );
}

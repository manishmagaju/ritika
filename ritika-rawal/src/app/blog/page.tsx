import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { connectDB, dbConfigured } from "@/lib/db";
import { BlogPost } from "@/models";
import { fmtDate, plain } from "@/lib/utils";
export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Blog", description: "Articles on English, IELTS, education and entrepreneurship.", alternates: { canonical: "/blog" } };
const CATS = ["English Grammar", "Spoken English", "IELTS Preparation", "English Vocabulary", "Communication Skills", "Education", "Entrepreneurship", "Technology", "Personal Growth", "Study Abroad"];
const PER = 9;

export default async function Blog({ searchParams }: { searchParams: { q?: string; cat?: string; page?: string } }) {
  const page = Math.max(1, Number(searchParams.page) || 1);
  let posts: any[] = [], total = 0;
  if (dbConfigured()) {
    try {
      await connectDB();
      const f: any = { status: "published" };
      if (searchParams.cat) f.category = searchParams.cat;
      if (searchParams.q) { const q = searchParams.q.slice(0, 60).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); f.$or = [{ title: new RegExp(q, "i") }, { excerpt: new RegExp(q, "i") }]; }
      [posts, total] = plain(await Promise.all([BlogPost.find(f).sort({ featured: -1, publishedAt: -1 }).skip((page - 1) * PER).limit(PER).lean(), BlogPost.countDocuments(f)]));
    } catch {}
  }
  const pages = Math.ceil(total / PER);
  const qs = (o: Record<string, string | number | undefined>) => { const u = new URLSearchParams(); Object.entries({ ...searchParams, ...o }).forEach(([k, v]) => v && u.set(k, String(v))); return `/blog?${u}`; };
  return (
    <>
      <PageHeader title="Blog" intro="Notes on learning English, preparing for IELTS, education and building a business." />
      <div className="wrap py-12">
        <form className="mb-6 flex gap-3" role="search"><input name="q" defaultValue={searchParams.q} placeholder="Search articles" aria-label="Search articles" className="field max-w-sm" /><button className="btn-primary">Search</button></form>
        <div className="mb-10 flex flex-wrap gap-2">{CATS.map((c) => <Link key={c} href={qs({ cat: searchParams.cat === c ? undefined : c, page: undefined })} className={`rounded-full border px-3.5 py-1 text-sm ${searchParams.cat === c ? "border-navy bg-navy text-white" : "border-slate-300 bg-white"}`}>{c}</Link>)}</div>
        {posts.length === 0 ? <p className="text-slate-600">No articles found.</p> : <div className="grid gap-5 md:grid-cols-3">{posts.map((b) => (
          <Link key={b.slug} href={`/blog/${b.slug}`} className="rounded-xl border border-slate-200 bg-white p-6 hover:border-royal"><p className="text-sm text-muted">{b.category} · {fmtDate(b.publishedAt)}</p><h2 className="mt-2 text-lg font-semibold">{b.title}</h2><p className="mt-2 text-sm text-slate-600">{b.excerpt}</p></Link>))}</div>}
        {pages > 1 && <nav className="mt-10 flex gap-2" aria-label="Pagination">{Array.from({ length: pages }, (_, i) => <Link key={i} href={qs({ page: i + 1 })} aria-current={page === i + 1 ? "page" : undefined} className={`rounded border px-3 py-1 text-sm ${page === i + 1 ? "bg-navy text-white" : "bg-white"}`}>{i + 1}</Link>)}</nav>}
      </div>
    </>
  );
}

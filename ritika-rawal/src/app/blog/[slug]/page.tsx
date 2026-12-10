import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { connectDB, dbConfigured } from "@/lib/db";
import { BlogPost } from "@/models";
import { fmtDate, plain, siteUrl } from "@/lib/utils";
export const dynamic = "force-dynamic";

async function load(slug: string) {
  if (!dbConfigured()) return null;
  try { await connectDB(); const post = plain(await BlogPost.findOne({ slug, status: "published" }).lean()) as any; if (!post) return null;
    const related = plain(await BlogPost.find({ status: "published", category: post.category, slug: { $ne: slug } }).limit(3).lean());
    return { post, related }; } catch { return null; }
}
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const d = await load(params.slug); if (!d) return {};
  return { title: d.post.seoTitle || d.post.title, description: d.post.seoDescription || d.post.excerpt, alternates: { canonical: `/blog/${params.slug}` }, openGraph: { type: "article", images: d.post.featuredImage ? [d.post.featuredImage] : undefined } };
}
export default async function Post({ params }: { params: { slug: string } }) {
  const d = await load(params.slug); if (!d) notFound();
  const { post, related } = d; const url = `${siteUrl()}/blog/${post.slug}`;
  const ld = { "@context": "https://schema.org", "@type": "Article", headline: post.title, datePublished: post.publishedAt, dateModified: post.updatedAt, author: { "@type": "Person", name: "Ritika Rawal" }, image: post.featuredImage || undefined, mainEntityOfPage: url };
  return (
    <>
      <PageHeader title={post.title} intro={`${fmtDate(post.publishedAt)} · ${post.readingMinutes} min read`} />
      <article className="wrap max-w-3xl py-12 prose-lite">
        {post.body.split(/\n\n+/).map((blk: string, i: number) => blk.startsWith("## ") ? <h2 key={i}>{blk.slice(3)}</h2> : blk.startsWith("### ") ? <h3 key={i}>{blk.slice(4)}</h3> : <p key={i}>{blk}</p>)}
        <div className="mt-10 flex gap-4 border-t border-slate-200 pt-6 text-sm">Share:
          <a className="text-royal" target="_blank" rel="noopener noreferrer" href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`}>Facebook</a>
          <a className="text-royal" target="_blank" rel="noopener noreferrer" href={`https://wa.me/?text=${encodeURIComponent(post.title + " " + url)}`}>WhatsApp</a>
          <a className="text-royal" target="_blank" rel="noopener noreferrer" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}>LinkedIn</a></div>
      </article>
      {related.length > 0 && <section className="wrap pb-12"><h2 className="mb-5 text-xl font-semibold">Related articles</h2><ul className="space-y-2">{related.map((r: any) => <li key={r.slug}><Link className="text-royal hover:underline" href={`/blog/${r.slug}`}>{r.title}</Link></li>)}</ul></section>}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}

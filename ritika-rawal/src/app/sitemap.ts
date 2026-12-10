import type { MetadataRoute } from "next";
import { connectDB, dbConfigured } from "@/lib/db";
import { BlogPost } from "@/models";
import { siteUrl } from "@/lib/utils";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl();
  const fixed = ["", "/about", "/english", "/ielts", "/entrepreneurship", "/newanext", "/projects", "/resources", "/blog", "/contact", "/book"].map((p) => ({ url: base + p }));
  let posts: MetadataRoute.Sitemap = [];
  if (dbConfigured()) { try { await connectDB(); posts = (await BlogPost.find({ status: "published" }).select("slug updatedAt").lean()).map((b) => ({ url: `${base}/blog/${b.slug}`, lastModified: (b as any).updatedAt })); } catch {} }
  return [...fixed, ...posts];
}

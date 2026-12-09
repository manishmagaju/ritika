
import type { MetadataRoute } from "next";
import { connectDB, dbConfigured } from "@/lib/db";
import { BlogPost } from "@/models";
import { siteUrl } from "@/lib/utils";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl();

  const fixed: MetadataRoute.Sitemap = [
    "",
    "/about",
    "/english",
    "/ielts",
    "/entrepreneurship",
    "/newanext",
    "/projects",
    "/resources",
    "/blog",
    "/contact",
    "/book",
  ].map((path) => ({
    url: `${base}${path}`,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));

  let posts: MetadataRoute.Sitemap = [];

  if (dbConfigured()) {
    try {
      await connectDB();

      const publishedPosts = await BlogPost.find({
        status: "published",
      })
        .select("slug updatedAt")
        .lean();

      posts = publishedPosts.map((post) => ({
        url: `${base}/blog/${post.slug}`,
        lastModified: post.updatedAt,
        changeFrequency: "monthly",
        priority: 0.6,
      }));
    } catch (error) {
      console.error("Sitemap blog fetching failed:", error);
    }
  }

  return [...fixed, ...posts];
}

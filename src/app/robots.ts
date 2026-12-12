
import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/utils";

export default function robots(): MetadataRoute.Robots {
  const privatePaths = [
    "/admin/",
    "/api/",
  ];

  const aiBots = [
    "OAI-SearchBot",
    "GPTBot",
    "ChatGPT-User",
    "ClaudeBot",
    "Claude-SearchBot",
    "PerplexityBot",
    "Google-Extended",
  ];

  return {
    rules: [
      // General search engine crawlers
      {
        userAgent: "*",
        allow: "/",
        disallow: privatePaths,
      },

      // AI crawlers
      ...aiBots.map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow: privatePaths,
      })),
    ],

    sitemap: `${siteUrl()}/sitemap.xml`,
  };
}

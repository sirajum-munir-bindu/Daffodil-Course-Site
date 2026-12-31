import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/utils";

const PUBLIC_ALLOW_PATHS = [
  "/",
  "/courses",
  "/catalog",
  "/categories",
  "/about",
  "/contact",
  "/privacy-policy",
  "/terms",
  "/llms.txt",
  "/llms-full.txt",
  "/api/courses",
  "/api/courses/",
  "/api/categories",
  "/api/categories/",
];

const PRIVATE_DISALLOW_PATHS = [
  "/admin",
  "/admin/",
  "/api/admin",
  "/api/admin/",
  "/api/auth",
  "/api/auth/",
  "/api/contact",
  "/api/enrollments",
];

const AI_AND_SEARCH_BOTS = [
  "Googlebot",
  "Bingbot",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-Web",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot",
  "Applebot-Extended",
  "DuckAssistBot",
  "Amazonbot",
  "meta-externalagent",
];

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getSiteUrl();
  return {
    rules: [
      {
        userAgent: "*",
        allow: PUBLIC_ALLOW_PATHS,
        disallow: PRIVATE_DISALLOW_PATHS,
      },
      ...AI_AND_SEARCH_BOTS.map((userAgent) => ({
        userAgent,
        allow: PUBLIC_ALLOW_PATHS,
        disallow: PRIVATE_DISALLOW_PATHS,
      })),
    ],
    host: baseUrl,
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}

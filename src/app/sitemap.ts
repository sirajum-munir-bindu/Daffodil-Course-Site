import type { MetadataRoute } from "next";
import { getCategoriesWithPublishedCount } from "@/lib/queries/categories";
import { getAllPublishedCourseSlugs } from "@/lib/queries/courses";
import { getSiteUrl, safeExternalUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getSiteUrl();
  const staticRoutes: MetadataRoute.Sitemap = [
    { path: "", changeFrequency: "daily" as const, priority: 1.0 },
    { path: "/courses", changeFrequency: "daily" as const, priority: 0.95 },
    { path: "/catalog", changeFrequency: "daily" as const, priority: 0.9 },
    { path: "/categories", changeFrequency: "weekly" as const, priority: 0.85 },
    { path: "/about", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/contact", changeFrequency: "monthly" as const, priority: 0.75 },
    { path: "/privacy-policy", changeFrequency: "yearly" as const, priority: 0.3 },
    { path: "/terms", changeFrequency: "yearly" as const, priority: 0.3 },
  ].map(({ path, changeFrequency, priority }) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
  }));

  const [courses, categories] = await Promise.all([
    getAllPublishedCourseSlugs(),
    getCategoriesWithPublishedCount(),
  ]);

  const categoryRoutes: MetadataRoute.Sitemap = categories
    .filter((cat) => cat.courseCount > 0)
    .map((cat) => ({
      url: `${baseUrl}/courses?category=${encodeURIComponent(cat.slug)}`,
      lastModified: new Date(cat.updatedAt),
      changeFrequency: "weekly" as const,
      priority: 0.85,
    }));

  const courseRoutes: MetadataRoute.Sitemap = courses.map((course) => {
    const thumbnail = course.thumbnail?.trim() || "";
    const absolutePoster = thumbnail
      ? safeExternalUrl(thumbnail)
        ? thumbnail
        : thumbnail.startsWith("/")
        ? `${baseUrl}${thumbnail}`
        : null
      : null;

    return {
      url: `${baseUrl}/courses/${course.slug}`,
      lastModified: course.updatedAt,
      changeFrequency: "weekly",
      priority: 0.9,
      ...(absolutePoster ? { images: [absolutePoster] } : {}),
    };
  });

  return [...staticRoutes, ...categoryRoutes, ...courseRoutes];
}

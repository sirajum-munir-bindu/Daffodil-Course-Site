import { getCategoriesWithPublishedCount } from "@/lib/queries/categories";
import { getAllPublishedCoursesForIndex } from "@/lib/queries/courses";
import { getSiteSettings } from "@/lib/queries/settings";
import { formatPrice, getSiteUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function GET() {
  const baseUrl = getSiteUrl();
  const [settings, categories, courses] = await Promise.all([
    getSiteSettings(),
    getCategoriesWithPublishedCount(),
    getAllPublishedCoursesForIndex(),
  ]);

  const coursesByCategory = new Map<string, typeof courses>();
  for (const course of courses) {
    const existing = coursesByCategory.get(course.category.slug) ?? [];
    existing.push(course);
    coursesByCategory.set(course.category.slug, existing);
  }

  const lines: string[] = [
    `# ${settings.brandName} — Daffodil Industry & Engineering Courses`,
    "",
    `> Official course discovery catalog for ${settings.brandName} (GIST, Skill.jobs & Daffodil International University / Daffodil Group in Bangladesh). Contains ${courses.length} published hands-on industry, engineering, polymer, energy, retail, supply chain, automation, and technical business training programs across ${categories.length} categories.`,
    "",
    "## Key Pages",
    "",
    `- [Homepage](${baseUrl}/): Overview, featured courses, statistics, and categories`,
    `- [Course Search & Filter](${baseUrl}/courses): Searchable paginated course catalog (supports ?q=, ?category=, ?level=, ?type=, ?price=, ?featured=true, ?sort=)`,
    `- [Full Course Directory](${baseUrl}/catalog): Complete HTML directory of all ${courses.length} published courses grouped by category (no pagination)`,
    `- [Categories](${baseUrl}/categories): All ${categories.length} course categories`,
    `- [About Skill Jobs](${baseUrl}/about): Organization overview`,
    `- [Contact](${baseUrl}/contact): Admissions inquiries (${settings.contactEmail}, ${settings.contactPhone})`,
    `- [Complete AI Catalog (llms-full.txt)](${baseUrl}/llms-full.txt): Full structured text of all ${courses.length} courses including descriptions, learning outcomes, and curriculum modules`,
    `- [Sitemap XML](${baseUrl}/sitemap.xml): Machine-readable XML sitemap`,
    "",
    "## Public Read-Only JSON APIs",
    "",
    `- Search courses: \`${baseUrl}/api/courses?q=<keyword>&category=<slug>&level=<level>&type=<format>&limit=50\``,
    `- Course details: \`${baseUrl}/api/courses/<slug>\``,
    `- Course curriculum PDF: \`${baseUrl}/api/courses/<slug>/curriculum\``,
    `- Export all published courses (CSV): \`${baseUrl}/api/courses/export?format=csv\``,
    `- Export all published courses (Excel): \`${baseUrl}/api/courses/export?format=xlsx\``,
    `- List categories: \`${baseUrl}/api/categories\``,
    "",
    "## Categories",
    "",
    ...categories.map(
      (cat) =>
        `- [${cat.name}](${baseUrl}/courses?category=${encodeURIComponent(cat.slug)}) (${cat.courseCount} courses)${cat.description ? `: ${cat.description.replace(/\s+/g, " ").trim()}` : ""}`
    ),
    "",
    "## All Published Courses",
    "",
  ];

  for (const cat of categories) {
    const catCourses = coursesByCategory.get(cat.slug) ?? [];
    if (catCourses.length === 0) continue;
    lines.push(`### ${cat.name} (${catCourses.length})`);
    lines.push("");
    for (const course of catCourses) {
      const fee = formatPrice(course.price, settings.currencySymbol);
      const summary = course.shortDescription.replace(/\s+/g, " ").trim();
      lines.push(
        `- [${course.title}](${baseUrl}/courses/${course.slug}) | ${course.level} | ${course.courseType} | ${course.duration} | ${fee} — ${summary}`
      );
    }
    lines.push("");
  }

  return new Response(lines.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=300, stale-while-revalidate=600",
      "Access-Control-Allow-Origin": "*",
    },
  });
}

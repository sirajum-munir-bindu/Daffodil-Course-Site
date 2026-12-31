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

  const lines: string[] = [
    `# ${settings.brandName} — Complete Course Catalog (llms-full.txt)`,
    "",
    `> Source: ${baseUrl}`,
    `> Provider: ${settings.brandName} (GIST, Skill.jobs & Daffodil International University — Daffodil Group, Bangladesh)`,
    `> Contact: ${settings.contactEmail} | ${settings.contactPhone} | ${settings.address}`,
    `> Total Published Courses: ${courses.length} | Total Categories: ${categories.length}`,
    `> Search API: ${baseUrl}/api/courses?q=<keyword>&category=<slug>&limit=50`,
    `> Course JSON API: ${baseUrl}/api/courses/<slug>`,
    `> Concise Index: ${baseUrl}/llms.txt`,
    "",
    "---",
    "",
  ];

  for (const course of courses) {
    const fee = formatPrice(course.price, settings.currencySymbol);
    lines.push(`## ${course.title}`);
    lines.push("");
    lines.push(`- URL: ${baseUrl}/courses/${course.slug}`);
    lines.push(`- JSON API: ${baseUrl}/api/courses/${course.slug}`);
    lines.push(`- Category: ${course.category.name} (${course.category.slug})`);
    lines.push(`- Instructor: ${course.instructorName}${course.instructorDesignation ? ` — ${course.instructorDesignation}` : ""}`);
    lines.push(`- Duration: ${course.duration}`);
    lines.push(`- Level: ${course.level}`);
    lines.push(`- Format: ${course.courseType}`);
    lines.push(`- Language: ${course.language}`);
    lines.push(`- Tuition: ${fee}`);
    if (course.enrollmentUrl) {
      lines.push(`- Enrollment URL: ${course.enrollmentUrl}`);
    }
    lines.push(`- Summary: ${course.shortDescription.replace(/\s+/g, " ").trim()}`);

    if (course.learningOutcomes.length > 0) {
      lines.push("");
      lines.push("### Learning Outcomes");
      for (const outcome of course.learningOutcomes) {
        lines.push(`- ${outcome.replace(/\s+/g, " ").trim()}`);
      }
    }

    if (course.curriculum.length > 0) {
      lines.push("");
      lines.push("### Curriculum");
      for (const mod of course.curriculum) {
        lines.push(
          `- **${mod.title}**${mod.duration ? ` (${mod.duration})` : ""}: ${mod.topics.map((t) => t.replace(/\s+/g, " ").trim()).join("; ")}`
        );
      }
    }

    lines.push("");
    lines.push("---");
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

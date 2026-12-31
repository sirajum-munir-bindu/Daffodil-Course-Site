import { ArrowRight, BookOpen, Download, FileSpreadsheet, FileText } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { getCategoriesWithPublishedCount } from "@/lib/queries/categories";
import { getAllPublishedCoursesForIndex } from "@/lib/queries/courses";
import { getSiteSettings } from "@/lib/queries/settings";
import { formatPrice, getAbsoluteUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Complete Course Directory",
  description:
    "Browse the complete index of all published Skill Jobs, GIST & Daffodil International University (DIU) industry, engineering, polymer, energy, automation, retail, and supply chain courses in Bangladesh.",
  alternates: { canonical: "/catalog" },
  openGraph: {
    title: "Complete Course Directory | Skill Jobs",
    description:
      "Full directory of every published course offered by Skill Jobs in Bangladesh, grouped by category with duration, level, format, instructor, and tuition.",
    url: getAbsoluteUrl("/catalog"),
  },
  twitter: {
    card: "summary_large_image",
    title: "Complete Course Directory | Skill Jobs",
    description:
      "Full directory of every published course offered by Skill Jobs in Bangladesh, grouped by category.",
  },
};

export default async function CatalogPage() {
  const [categories, courses, settings] = await Promise.all([
    getCategoriesWithPublishedCount(),
    getAllPublishedCoursesForIndex(),
    getSiteSettings(),
  ]);

  const coursesByCategory = new Map<string, typeof courses>();
  for (const course of courses) {
    const existing = coursesByCategory.get(course.category.slug) ?? [];
    existing.push(course);
    coursesByCategory.set(course.category.slug, existing);
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Complete Course Directory | Skill Jobs",
    url: getAbsoluteUrl("/catalog"),
    description: `Complete directory of all ${courses.length} published industry and engineering courses from Skill Jobs in Bangladesh.`,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: courses.length,
      itemListElement: courses.map((course, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: course.title,
        url: getAbsoluteUrl(`/courses/${course.slug}`),
      })),
    },
  };

  return (
    <div className="bg-slate-50/60 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="border-b border-slate-200/80 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
            Full Index
          </p>
          <h1 className="mt-1.5 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Complete Course Directory
          </h1>
          <p className="mt-2.5 max-w-3xl text-sm text-slate-600 sm:text-base">
            All <strong className="font-semibold text-slate-900">{courses.length}</strong>{" "}
            published courses across{" "}
            <strong className="font-semibold text-slate-900">{categories.length}</strong>{" "}
            categories on a single page for fast browsing, search, and indexing.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3 text-xs font-semibold">
            <Link
              href="/courses"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
            >
              <BookOpen className="h-3.5 w-3.5" />
              Filter &amp; Search View
            </Link>
            <a
              href="/llms.txt"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
            >
              <FileText className="h-3.5 w-3.5" />
              llms.txt
            </a>
            <a
              href="/llms-full.txt"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
            >
              <FileText className="h-3.5 w-3.5" />
              llms-full.txt
            </a>
            <a
              href="/api/courses/export?format=csv"
              download
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
            >
              <Download className="h-3.5 w-3.5" />
              Export CSV
            </a>
            <a
              href="/api/courses/export?format=xlsx"
              download
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
            >
              <FileSpreadsheet className="h-3.5 w-3.5" />
              Export Excel
            </a>
          </div>

          {categories.length > 0 && (
            <nav aria-label="Jump to category" className="mt-6 flex flex-wrap gap-2">
              {categories
                .filter((cat) => (coursesByCategory.get(cat.slug)?.length ?? 0) > 0)
                .map((cat) => (
                  <a
                    key={cat.id}
                    href={`#cat-${cat.slug}`}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                  >
                    {cat.name} ({coursesByCategory.get(cat.slug)?.length ?? 0})
                  </a>
                ))}
            </nav>
          )}
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-12 px-4 pt-10 sm:px-6 lg:px-8">
        {categories.map((cat) => {
          const catCourses = coursesByCategory.get(cat.slug) ?? [];
          if (catCourses.length === 0) return null;

          return (
            <section key={cat.id} id={`cat-${cat.slug}`} className="scroll-mt-24">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-3">
                <div>
                  <h2 className="text-xl font-bold tracking-tight text-slate-900">
                    {cat.name}
                  </h2>
                  {cat.description && (
                    <p className="mt-1 text-sm text-slate-600">{cat.description}</p>
                  )}
                </div>
                <Link
                  href={`/courses?category=${encodeURIComponent(cat.slug)}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-800"
                >
                  Filter category ({catCourses.length})
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <ul className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {catCourses.map((course) => (
                  <li
                    key={course.id}
                    className="flex flex-col rounded-xl border border-slate-200/80 bg-white p-4 shadow-xs transition hover:border-blue-200"
                  >
                    <h3 className="text-sm font-bold leading-snug text-slate-900">
                      <Link
                        href={`/courses/${course.slug}`}
                        className="hover:text-blue-700 hover:underline"
                      >
                        {course.title}
                      </Link>
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {course.shortDescription}
                    </p>
                    <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 pt-3 text-[11px] font-medium text-slate-500">
                      <span>{course.level}</span>
                      <span aria-hidden="true">·</span>
                      <span>{course.courseType}</span>
                      <span aria-hidden="true">·</span>
                      <span>{course.duration}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-slate-800">
                        {formatPrice(course.price, settings.currencySymbol)}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}

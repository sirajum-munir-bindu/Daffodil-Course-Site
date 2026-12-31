import { BookOpen, ChevronLeft, ChevronRight, SearchX } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CourseCard } from "@/components/courses/course-card";
import { CourseFiltersBar } from "@/components/courses/course-filters-bar";
import { Button } from "@/components/ui/button";
import { getCategoriesWithPublishedCount } from "@/lib/queries/categories";
import { getPublishedCourses } from "@/lib/queries/courses";
import { getSiteSettings } from "@/lib/queries/settings";
import { getAbsoluteUrl } from "@/lib/utils";
import type { CourseFilters } from "@/types";

export const dynamic = "force-dynamic";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function getSingle(value: string | string[] | undefined): string | undefined {
  return typeof value === "string" ? value : undefined;
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: SearchParams;
}): Promise<Metadata> {
  const sp = await searchParams;
  const q = getSingle(sp.q)?.trim();
  const categorySlug = getSingle(sp.category)?.trim();
  const level = getSingle(sp.level)?.trim();
  const courseType = getSingle(sp.type)?.trim();
  const priceRaw = getSingle(sp.price)?.trim();
  const featured = getSingle(sp.featured) === "true";
  const sortRaw = getSingle(sp.sort)?.trim();
  const page = Math.max(1, Number(getSingle(sp.page)) || 1);

  const hasNonCanonicalFilters = Boolean(
    q ||
      (level && level !== "all") ||
      (courseType && courseType !== "all") ||
      (priceRaw && priceRaw !== "all") ||
      featured ||
      (sortRaw && sortRaw !== "newest")
  );

  // Clean category landing page: indexable with unique title, description & canonical
  if (categorySlug && categorySlug !== "all" && !hasNonCanonicalFilters) {
    const categories = await getCategoriesWithPublishedCount();
    const matched = categories.find((c) => c.slug === categorySlug);
    if (matched) {
      const catTitle =
        page > 1 ? `${matched.name} Courses — Page ${page}` : `${matched.name} Courses`;
      const catDesc =
        matched.description?.trim() ||
        `Explore hands-on ${matched.name} training programs offered by Skill Jobs in Bangladesh.`;
      const canonical =
        page > 1
          ? `/courses?category=${encodeURIComponent(matched.slug)}&page=${page}`
          : `/courses?category=${encodeURIComponent(matched.slug)}`;
      return {
        title: catTitle,
        description: catDesc,
        alternates: { canonical },
        openGraph: {
          title: `${catTitle} | Skill Jobs`,
          description: catDesc,
          url: getAbsoluteUrl(canonical),
        },
        twitter: {
          card: "summary_large_image",
          title: `${catTitle} | Skill Jobs`,
          description: catDesc,
        },
      };
    }
  }

  // Search or multi-filter URLs: keep crawlable (follow links) but avoid duplicate index bloat
  if (hasNonCanonicalFilters) {
    const title = q
      ? `Search Courses: "${q}"`
      : featured
      ? "Featured Courses"
      : "Filtered Courses";
    return {
      title,
      description:
        "Browse and filter hands-on industry and engineering courses offered by Skill Jobs in Bangladesh.",
      alternates: { canonical: "/courses" },
      robots: { index: false, follow: true },
    };
  }

  const pageTitle = page > 1 ? `All Courses — Page ${page}` : "All Courses";
  const pageCanonical = page > 1 ? `/courses?page=${page}` : "/courses";
  const desc =
    "Browse hands-on industry and engineering courses in Bangladesh from Skill Jobs, GIST & DIU — including Automotive & EV, HVAC & MEP, Solar PV, Renewable Energy, EMS, EPC, CNC & CAD/CAM, Robotics, Lean Manufacturing, Quality Control, Procurement & Technical Sales.";

  return {
    title: pageTitle,
    description: desc,
    alternates: { canonical: pageCanonical },
    openGraph: {
      title: `${pageTitle} | Skill Jobs`,
      description: desc,
      url: getAbsoluteUrl(pageCanonical),
    },
    twitter: {
      card: "summary_large_image",
      title: `${pageTitle} | Skill Jobs`,
      description: desc,
    },
  };
}

export default async function CoursesPage({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const q = getSingle(sp.q);
  const category = getSingle(sp.category);
  const level = getSingle(sp.level);
  const courseType = getSingle(sp.type);
  const priceRaw = getSingle(sp.price) || "all";
  const featured = getSingle(sp.featured) === "true";
  const sortRaw = getSingle(sp.sort) || "newest";
  const page = Math.max(1, Number(getSingle(sp.page)) || 1);

  const allowedPrices = new Set([
    "all",
    "free",
    "paid",
    "under-5000",
    "5000-15000",
    "over-15000",
  ]);
  const allowedSorts = new Set(["newest", "oldest", "title-asc", "title-desc"]);

  const filters: CourseFilters = {
    q,
    category,
    level,
    courseType,
    priceFilter: (allowedPrices.has(priceRaw) ? priceRaw : "all") as CourseFilters["priceFilter"],
    featured,
    sort: (allowedSorts.has(sortRaw) ? sortRaw : "newest") as CourseFilters["sort"],
    page,
    limit: 9,
  };

  let errorMessage: string | null = null;
  let coursesResult = { items: [] as Awaited<ReturnType<typeof getPublishedCourses>>["items"], total: 0, page: 1, limit: 9, totalPages: 1 };
  const [categories, settings] = await Promise.all([
    getCategoriesWithPublishedCount(),
    getSiteSettings(),
  ]);

  try {
    coursesResult = await getPublishedCourses(filters);
  } catch (err) {
    console.error("Failed to fetch courses:", err);
    errorMessage =
      "We could not load the course catalog right now. Please verify the database connection and try again.";
  }

  function buildPageHref(targetPage: number) {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (category) params.set("category", category);
    if (level) params.set("level", level);
    if (courseType) params.set("type", courseType);
    if (priceRaw && priceRaw !== "all") params.set("price", priceRaw);
    if (featured) params.set("featured", "true");
    if (sortRaw && sortRaw !== "newest") params.set("sort", sortRaw);
    if (targetPage > 1) params.set("page", String(targetPage));
    const qs = params.toString();
    return qs ? `/courses?${qs}` : "/courses";
  }

  const activeCategoryObj =
    category && category !== "all"
      ? categories.find((c) => c.slug === category)
      : undefined;

  const startItem = coursesResult.total === 0 ? 0 : (coursesResult.page - 1) * coursesResult.limit + 1;
  const endItem = Math.min(coursesResult.total, coursesResult.page * coursesResult.limit);
  const filterKey = [q || "", category || "all", level || "all", courseType || "all", priceRaw, sortRaw, featured ? "1" : "0"].join("|");

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: activeCategoryObj ? `${activeCategoryObj.name} Courses | Skill Jobs` : "All Courses | Skill Jobs",
    url: getAbsoluteUrl(buildPageHref(coursesResult.page)),
    description:
      activeCategoryObj?.description?.trim() ||
      "Published industry and engineering courses offered by Skill Jobs in Bangladesh.",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: coursesResult.items.length,
      itemListElement: coursesResult.items.map((course, idx) => ({
        "@type": "ListItem",
        position: startItem + idx,
        name: course.title,
        url: getAbsoluteUrl(`/courses/${course.slug}`),
      })),
    },
  };

  return (
    <div className="bg-slate-50/60 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      {/* Header banner */}
      <section className="border-b border-slate-200/80 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
            {activeCategoryObj ? "Course Category" : "Skill Jobs Catalog"}
          </p>
          <h1 className="mt-1.5 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            {activeCategoryObj
              ? `${activeCategoryObj.name} Courses`
              : "Explore All Courses"}
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm text-slate-600 sm:text-base">
            {activeCategoryObj?.description?.trim() ||
              "Search and filter our published programs by category, experience level, learning format, and tuition to find the right fit for your career goals."}
          </p>
          <p className="mt-3 text-xs font-medium text-slate-500">
            Want to browse every course at once?{" "}
            <Link href="/catalog" className="font-semibold text-blue-700 hover:underline">
              View complete course directory
            </Link>
            .
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <CourseFiltersBar
          key={filterKey}
          categories={categories}
          currentQ={q || ""}
          currentCategory={category || "all"}
          currentLevel={level || "all"}
          currentType={courseType || "all"}
          currentPrice={priceRaw}
          currentSort={sortRaw}
          currentFeatured={featured}
        />

        {/* Results summary */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 text-sm text-slate-600">
          <p>
            Showing <span className="font-semibold text-slate-900">{startItem}</span>–
            <span className="font-semibold text-slate-900">{endItem}</span> of{" "}
            <span className="font-semibold text-slate-900">{coursesResult.total}</span>{" "}
            {coursesResult.total === 1 ? "course" : "courses"}
            {q ? (
              <>
                {" "}
                for &ldquo;<span className="font-semibold text-slate-900">{q}</span>&rdquo;
              </>
            ) : null}
          </p>
        </div>

        {/* Error state */}
        {errorMessage && (
          <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-800">
            {errorMessage}
          </div>
        )}

        {/* Grid */}
        {!errorMessage && coursesResult.items.length > 0 && (
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {coursesResult.items.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                currencySymbol={settings.currencySymbol}
              />
            ))}
          </div>
        )}

        {/* Empty state */}
        {!errorMessage && coursesResult.items.length === 0 && (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
              {q || category || level || courseType ? (
                <SearchX className="h-6 w-6" />
              ) : (
                <BookOpen className="h-6 w-6" />
              )}
            </div>
            <h2 className="mt-4 text-lg font-bold text-slate-900">No matching courses found</h2>
            <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-600">
              Try adjusting your search keywords, switching categories, or clearing some active
              filters.
            </p>
            <Button asChild className="mt-6" variant="outline">
              <Link href="/courses">Clear All Filters</Link>
            </Button>
          </div>
        )}

        {/* Pagination */}
        {coursesResult.totalPages > 1 && (
          <nav
            className="mt-10 flex flex-wrap items-center justify-center gap-1.5 sm:mt-12 sm:gap-2"
            aria-label="Pagination"
          >
            <Button
              asChild
              variant="outline"
              size="sm"
              className={coursesResult.page <= 1 ? "pointer-events-none opacity-40" : ""}
            >
              <Link href={buildPageHref(Math.max(1, coursesResult.page - 1))}>
                <ChevronLeft className="h-4 w-4" />
                <span className="hidden sm:inline">Previous</span>
              </Link>
            </Button>

            <div className="flex flex-wrap items-center justify-center gap-1 px-1 text-sm sm:px-2">
              {Array.from({ length: coursesResult.totalPages }).map((_, idx) => {
                const p = idx + 1;
                const active = p === coursesResult.page;
                return (
                  <Link
                    key={p}
                    href={buildPageHref(p)}
                    aria-current={active ? "page" : undefined}
                    className={`inline-flex h-8.5 w-8.5 items-center justify-center rounded-lg text-sm font-semibold transition ${
                      active
                        ? "bg-blue-700 text-white shadow-xs"
                        : "text-slate-600 hover:bg-slate-200/70"
                    }`}
                  >
                    {p}
                  </Link>
                );
              })}
            </div>

            <Button
              asChild
              variant="outline"
              size="sm"
              className={
                coursesResult.page >= coursesResult.totalPages
                  ? "pointer-events-none opacity-40"
                  : ""
              }
            >
              <Link
                href={buildPageHref(
                  Math.min(coursesResult.totalPages, coursesResult.page + 1)
                )}
              >
                <span className="hidden sm:inline">Next</span>
                <ChevronRight className="h-4 w-4" />
              </Link>
            </Button>
          </nav>
        )}
      </div>
    </div>
  );
}

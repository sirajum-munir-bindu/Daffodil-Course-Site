import { NextResponse, type NextRequest } from "next/server";
import { getPublishedCourses } from "@/lib/queries/courses";
import { getAbsoluteUrl } from "@/lib/utils";
import type { CourseFilters } from "@/types";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const sp = request.nextUrl.searchParams;
    const priceParam = sp.get("price") || "all";
    const allowedPrices = new Set([
      "all",
      "free",
      "paid",
      "under-5000",
      "5000-15000",
      "over-15000",
    ]);
    const sortParam = sp.get("sort") || "newest";
    const allowedSorts = new Set(["newest", "oldest", "title-asc", "title-desc"]);

    const filters: CourseFilters = {
      q: sp.get("q") || undefined,
      category: sp.get("category") || undefined,
      level: sp.get("level") || undefined,
      courseType: sp.get("type") || undefined,
      priceFilter: (allowedPrices.has(priceParam)
        ? priceParam
        : "all") as CourseFilters["priceFilter"],
      featured: sp.get("featured") === "true",
      sort: (allowedSorts.has(sortParam) ? sortParam : "newest") as CourseFilters["sort"],
      page: Number(sp.get("page")) || 1,
      limit: Number(sp.get("limit")) || 20,
    };

    const result = await getPublishedCourses(filters);
    const itemsWithUrls = result.items.map((item) => ({
      ...item,
      url: getAbsoluteUrl(`/courses/${item.slug}`),
      apiUrl: getAbsoluteUrl(`/api/courses/${item.slug}`),
    }));

    return NextResponse.json(
      {
        ...result,
        items: itemsWithUrls,
      },
      {
        headers: {
          "Cache-Control": "public, max-age=120, stale-while-revalidate=300",
          "Access-Control-Allow-Origin": "*",
        },
      }
    );
  } catch (error) {
    console.error("Error fetching public courses:", error);
    return NextResponse.json({ error: "Failed to load courses." }, { status: 500 });
  }
}

import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import {
  buildCoursesCsv,
  buildCoursesExcelBuffer,
  type ExportCourseRow,
} from "@/lib/export-utils";
import { getAdminCoursesForExport } from "@/lib/queries/courses";
import { getSiteSettings } from "@/lib/queries/settings";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { error } = await requireAdminApi();
  if (error) return error;

  try {
    const { searchParams } = new URL(request.url);
    const formatRaw = (searchParams.get("format") || "xlsx").toLowerCase();
    const format = formatRaw === "csv" ? "csv" : "xlsx";
    const statusRaw = searchParams.get("status");
    const status =
      statusRaw === "published" || statusRaw === "draft" ? statusRaw : "all";
    const featured =
      searchParams.get("featured") === "featured" ? "featured" : "all";

    const [courses, settings] = await Promise.all([
      getAdminCoursesForExport({
        q: searchParams.get("q") || undefined,
        categoryId: searchParams.get("categoryId") || undefined,
        status,
        featured,
      }),
      getSiteSettings(),
    ]);

    const rows: ExportCourseRow[] = courses.map((course) => ({
      title: course.title,
      slug: course.slug,
      shortDescription: course.shortDescription,
      categoryName: course.category.name,
      categorySlug: course.category.slug,
      instructorName: course.instructorName,
      instructorDesignation: course.instructorDesignation,
      duration: course.duration,
      level: course.level,
      courseType: course.courseType,
      language: course.language,
      price: course.price,
      isPublished: course.isPublished,
      isFeatured: course.isFeatured,
      enrollmentUrl: course.enrollmentUrl,
      learningOutcomes: course.learningOutcomes,
      curriculum: course.curriculum,
      updatedAt: course.updatedAt,
    }));

    const dateStamp = new Date().toISOString().slice(0, 10);

    if (format === "csv") {
      const csv = buildCoursesCsv(rows, {
        currencySymbol: settings.currencySymbol,
        includeAdminFields: true,
      });

      return new NextResponse(csv, {
        status: 200,
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": `attachment; filename="skill-jobs-courses-${dateStamp}.csv"`,
          "Cache-Control": "no-store",
        },
      });
    }

    const buffer = await buildCoursesExcelBuffer(rows, {
      currencySymbol: settings.currencySymbol,
      includeAdminFields: true,
    });

    return new NextResponse(new Uint8Array(buffer), {
      status: 200,
      headers: {
        "Content-Type":
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "Content-Disposition": `attachment; filename="skill-jobs-courses-${dateStamp}.xlsx"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    console.error("Admin courses export error:", err);
    return NextResponse.json(
      { error: "Failed to export courses." },
      { status: 500 }
    );
  }
}

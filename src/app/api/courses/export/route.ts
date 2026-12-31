import { NextResponse } from "next/server";
import {
  buildCoursesCsv,
  buildCoursesExcelBuffer,
  type ExportCourseRow,
} from "@/lib/export-utils";
import { getAllPublishedCoursesForIndex } from "@/lib/queries/courses";
import { getSiteSettings } from "@/lib/queries/settings";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const formatRaw = (searchParams.get("format") || "csv").toLowerCase();
    const format = formatRaw === "xlsx" ? "xlsx" : "csv";
    const q = searchParams.get("q") || undefined;
    const category = searchParams.get("category") || undefined;

    const [courses, settings] = await Promise.all([
      getAllPublishedCoursesForIndex({ q, category }),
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
      enrollmentUrl: course.enrollmentUrl,
      learningOutcomes: course.learningOutcomes,
      curriculum: course.curriculum,
      updatedAt: course.updatedAt,
    }));

    const dateStamp = new Date().toISOString().slice(0, 10);

    if (format === "xlsx") {
      const buffer = await buildCoursesExcelBuffer(rows, {
        currencySymbol: settings.currencySymbol,
        includeAdminFields: false,
      });

      return new NextResponse(new Uint8Array(buffer), {
        status: 200,
        headers: {
          "Content-Type":
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          "Content-Disposition": `attachment; filename="skill-jobs-courses-${dateStamp}.xlsx"`,
          "Cache-Control": "public, max-age=300, stale-while-revalidate=600",
          "Access-Control-Allow-Origin": "*",
        },
      });
    }

    const csv = buildCoursesCsv(rows, {
      currencySymbol: settings.currencySymbol,
      includeAdminFields: false,
    });

    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="skill-jobs-courses-${dateStamp}.csv"`,
        "Cache-Control": "public, max-age=300, stale-while-revalidate=600",
        "Access-Control-Allow-Origin": "*",
      },
    });
  } catch (err) {
    console.error("Public courses export error:", err);
    return NextResponse.json(
      { error: "Failed to export courses." },
      { status: 500 }
    );
  }
}

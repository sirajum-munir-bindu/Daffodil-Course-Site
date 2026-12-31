import { NextResponse } from "next/server";
import { getCourseBySlug } from "@/lib/queries/courses";
import { getAbsoluteUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params;
    const course = await getCourseBySlug(slug);

    if (!course) {
      return NextResponse.json({ error: "Course not found." }, { status: 404 });
    }

    return NextResponse.json(
      {
        ...course,
        url: getAbsoluteUrl(`/courses/${course.slug}`),
        curriculumPdfUrl: getAbsoluteUrl(`/api/courses/${encodeURIComponent(course.slug)}/curriculum`),
      },
      {
        headers: {
          "Cache-Control": "public, max-age=120, stale-while-revalidate=300",
          "Access-Control-Allow-Origin": "*",
        },
      }
    );
  } catch (error) {
    console.error("Error fetching public course details:", error);
    return NextResponse.json({ error: "Failed to load course." }, { status: 500 });
  }
}

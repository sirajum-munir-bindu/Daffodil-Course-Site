import { NextResponse } from "next/server";
import { generateCurriculumPdf } from "@/lib/pdf/curriculum-pdf";
import { getCourseBySlug } from "@/lib/queries/courses";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const course = await getCourseBySlug(slug);

  if (!course) {
    return NextResponse.json({ error: "Course not found." }, { status: 404 });
  }

  try {
    const pdfBytes = await generateCurriculumPdf(course);
    const safeFilename = `${course.slug.replace(/[^a-z0-9-_]/gi, "-")}-curriculum.pdf`;

    return new NextResponse(Buffer.from(pdfBytes), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${safeFilename}"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    console.error("Failed to generate curriculum PDF:", err);
    return NextResponse.json(
      { error: "Failed to generate curriculum PDF." },
      { status: 500 }
    );
  }
}

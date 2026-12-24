import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { getAdminEnrollments } from "@/lib/queries/enrollments";

export async function GET(request: Request) {
  const { error } = await requireAdminApi();
  if (error) return error;

  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get("q") || undefined;
    const courseId = searchParams.get("courseId") || undefined;
    const page = Math.max(1, Number(searchParams.get("page")) || 1);
    const limit = Math.min(100, Math.max(1, Number(searchParams.get("limit")) || 20));

    const result = await getAdminEnrollments({ q, courseId, page, limit });
    return NextResponse.json(result);
  } catch (err) {
    console.error("Admin enrollments fetch error:", err);
    return NextResponse.json(
      { error: "Failed to load enrollments." },
      { status: 500 }
    );
  }
}

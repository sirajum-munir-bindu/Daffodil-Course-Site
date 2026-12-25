import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import {
  createEmptyCareerFramework,
  getCareerCompletionSummary,
  normalizeHashtagList,
  normalizeKeywordList,
  normalizeSectionData,
  serializeCareerFramework,
} from "@/lib/career-framework";
import {
  buildCareerFrameworkDbPayload,
  toNormalizedFrameworkData,
} from "@/lib/career-framework-db";
import { prisma } from "@/lib/prisma";
import {
  careerFrameworkSectionUpdateSchema,
  careerFrameworkSeoUpdateSchema,
  courseCareerFrameworkSchema,
} from "@/lib/validations/career-framework";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: RouteContext) {
  const { error } = await requireAdminApi();
  if (error) return error;

  const { id } = await context.params;
  try {
    const course = await prisma.course.findUnique({
      where: { id },
      select: { id: true, careerFramework: true },
    });
    if (!course) {
      return NextResponse.json({ error: "Course not found." }, { status: 404 });
    }
    const framework =
      serializeCareerFramework(course.careerFramework) ?? createEmptyCareerFramework();
    return NextResponse.json({
      careerFramework: framework,
      summary: getCareerCompletionSummary(framework),
    });
  } catch (err) {
    console.error("Get career framework error:", err);
    return NextResponse.json(
      { error: "Failed to load career framework." },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request, context: RouteContext) {
  const { error } = await requireAdminApi();
  if (error) return error;

  const { id } = await context.params;
  try {
    const course = await prisma.course.findUnique({
      where: { id },
      select: { id: true, slug: true, careerFramework: true },
    });
    if (!course) {
      return NextResponse.json({ error: "Course not found." }, { status: 404 });
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
    }

    const existing =
      serializeCareerFramework(course.careerFramework) ?? createEmptyCareerFramework();
    let nextFramework = existing;

    // 1. Single section save
    if ("sectionKey" in body && "section" in body) {
      const parsed = careerFrameworkSectionUpdateSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          { error: parsed.error.issues[0]?.message || "Invalid section data." },
          { status: 400 }
        );
      }
      const { sectionKey, section } = parsed.data;
      nextFramework = {
        ...existing,
        [sectionKey]: {
          ...normalizeSectionData(sectionKey, section),
          updatedAt: new Date().toISOString(),
        },
      };
    }
    // 2. SEO-only save
    else if ("seo" in body && !("jobMarket" in body)) {
      const parsed = careerFrameworkSeoUpdateSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          { error: parsed.error.issues[0]?.message || "Invalid SEO data." },
          { status: 400 }
        );
      }
      nextFramework = {
        ...existing,
        seo: {
          primaryKeyword: parsed.data.seo.primaryKeyword.trim(),
          secondaryKeywords: normalizeKeywordList(parsed.data.seo.secondaryKeywords),
          relatedKeywords: normalizeKeywordList(parsed.data.seo.relatedKeywords),
          longTailKeywords: normalizeKeywordList(parsed.data.seo.longTailKeywords),
          hashtags: normalizeHashtagList(parsed.data.seo.hashtags),
          seoMetaTitle: parsed.data.seo.seoMetaTitle.trim(),
          seoMetaDescription: parsed.data.seo.seoMetaDescription.trim(),
        },
      };
    }
    // 3. Full framework save
    else {
      const parsed = courseCareerFrameworkSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          { error: parsed.error.issues[0]?.message || "Invalid career framework data." },
          { status: 400 }
        );
      }
      nextFramework = toNormalizedFrameworkData(parsed.data);
    }

    const dbPayload = buildCareerFrameworkDbPayload(nextFramework);
    const saved = await prisma.courseCareerFramework.upsert({
      where: { courseId: id },
      create: { courseId: id, ...dbPayload },
      update: dbPayload,
    });

    const serialized = serializeCareerFramework(saved)!;
    const summary = getCareerCompletionSummary(serialized);

    revalidatePath(`/courses/${course.slug}`);
    revalidatePath("/admin/courses");
    revalidatePath("/admin/dashboard");
    revalidatePath(`/admin/courses/${id}/edit`);

    return NextResponse.json({
      careerFramework: serialized,
      summary,
    });
  } catch (err) {
    console.error("Save career framework error:", err);
    return NextResponse.json(
      { error: "Failed to save career framework." },
      { status: 500 }
    );
  }
}

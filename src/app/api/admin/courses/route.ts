import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import {
  createEmptyCareerFramework,
  validateCareerFrameworkForPublish,
} from "@/lib/career-framework";
import {
  buildCareerFrameworkDbPayload,
  toNormalizedFrameworkData,
} from "@/lib/career-framework-db";
import { prisma } from "@/lib/prisma";
import { getAdminCourses } from "@/lib/queries/courses";
import { courseSchema } from "@/lib/validations/course";

export async function GET(request: NextRequest) {
  const { error } = await requireAdminApi();
  if (error) return error;

  try {
    const sp = request.nextUrl.searchParams;
    const statusParam = sp.get("status");
    const status =
      statusParam === "published" || statusParam === "draft" ? statusParam : "all";
    const featured = sp.get("featured") === "featured" ? "featured" : "all";

    const result = await getAdminCourses({
      q: sp.get("q") || undefined,
      categoryId: sp.get("categoryId") || undefined,
      status,
      featured,
      page: Number(sp.get("page")) || 1,
      limit: Number(sp.get("limit")) || 10,
    });
    return NextResponse.json(result);
  } catch (err) {
    console.error("Admin courses list error:", err);
    return NextResponse.json({ error: "Failed to fetch courses." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const { error } = await requireAdminApi();
  if (error) return error;

  try {
    const body = await request.json().catch(() => null);
    const parsed = courseSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || "Invalid course data.",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const categoryExists = await prisma.category.findUnique({
      where: { id: data.categoryId },
      select: { id: true },
    });
    if (!categoryExists) {
      return NextResponse.json({ error: "Selected category does not exist." }, { status: 400 });
    }

    const frameworkData = data.careerFramework
      ? toNormalizedFrameworkData(data.careerFramework)
      : createEmptyCareerFramework();

    if (data.isPublished) {
      const validation = validateCareerFrameworkForPublish(frameworkData);
      if (!validation.valid) {
        return NextResponse.json(
          {
            error:
              validation.errors[0] ||
              "All six Career Value sections must be completed before publishing.",
            validationErrors: validation.errors,
          },
          { status: 400 }
        );
      }
    }

    const course = await prisma.course.create({
      data: {
        title: data.title,
        slug: data.slug,
        shortDescription: data.shortDescription,
        description: data.description,
        thumbnail: data.thumbnail || "",
        categoryId: data.categoryId,
        instructorName: data.instructorName,
        instructorDesignation: data.instructorDesignation || null,
        instructorBio: data.instructorBio || null,
        instructorPhoto: data.instructorPhoto || null,
        duration: data.duration,
        level: data.level,
        courseType: data.courseType,
        price: data.price,
        language: data.language,
        learningOutcomes: data.learningOutcomes,
        requirements: data.requirements,
        targetAudience: data.targetAudience,
        curriculum: data.curriculum && data.curriculum.length > 0 ? data.curriculum : undefined,
        enrollmentUrl: data.enrollmentUrl || null,
        isFeatured: data.isFeatured,
        isPublished: data.isPublished,
        careerFramework: {
          create: buildCareerFrameworkDbPayload(frameworkData),
        },
      },
      include: {
        category: { select: { id: true, name: true, slug: true } },
        careerFramework: {
          select: { completedSectionsCount: true, needsReviewCount: true },
        },
      },
    });

    revalidatePath("/");
    revalidatePath("/courses");
    revalidatePath("/categories");
    revalidatePath(`/courses/${course.slug}`);
    revalidatePath("/admin/dashboard");
    revalidatePath("/admin/courses");

    return NextResponse.json(
      {
        ...course,
        price: course.price !== null ? Number(course.price) : null,
      },
      { status: 201 }
    );
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
      return NextResponse.json(
        { error: "A course with this slug already exists. Choose a unique slug." },
        { status: 409 }
      );
    }
    console.error("Admin create course error:", err);
    return NextResponse.json({ error: "Failed to create course." }, { status: 500 });
  }
}

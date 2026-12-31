import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import {
  serializeCareerFramework,
  validateCareerFrameworkForPublish,
} from "@/lib/career-framework";
import {
  buildCareerFrameworkDbPayload,
  toNormalizedFrameworkData,
} from "@/lib/career-framework-db";
import { prisma } from "@/lib/prisma";
import { getAdminCourseById } from "@/lib/queries/courses";
import { coursePatchSchema } from "@/lib/validations/course";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: RouteContext) {
  const { error } = await requireAdminApi();
  if (error) return error;

  const { id } = await context.params;
  try {
    const course = await getAdminCourseById(id);
    if (!course) {
      return NextResponse.json({ error: "Course not found." }, { status: 404 });
    }
    return NextResponse.json(course);
  } catch (err) {
    console.error("Admin get course error:", err);
    return NextResponse.json({ error: "Failed to load course." }, { status: 500 });
  }
}

export async function PATCH(request: Request, context: RouteContext) {
  const { error } = await requireAdminApi();
  if (error) return error;

  const { id } = await context.params;
  try {
    const existing = await prisma.course.findUnique({
      where: { id },
      select: {
        id: true,
        slug: true,
        isPublished: true,
        careerFramework: true,
      },
    });
    if (!existing) {
      return NextResponse.json({ error: "Course not found." }, { status: 404 });
    }

    const body = await request.json().catch(() => null);
    const parsed = coursePatchSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || "Invalid update payload.",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const incomingFramework = data.careerFramework
      ? toNormalizedFrameworkData(data.careerFramework)
      : undefined;

    // Enforce completion validation whenever transitioning a draft course to published.
    // Existing already-published courses are not forced offline so legacy courses stay live
    // while admins complete their six Career Value sections.
    if (!existing.isPublished && data.isPublished === true) {
      const frameworkToCheck =
        incomingFramework ?? serializeCareerFramework(existing.careerFramework);
      const validation = validateCareerFrameworkForPublish(frameworkToCheck);
      if (!validation.valid) {
        return NextResponse.json(
          {
            error:
              validation.errors[0] ||
              "Complete all six Career Value sections before publishing this course.",
            validationErrors: validation.errors,
          },
          { status: 400 }
        );
      }
    }
    if (data.categoryId) {
      const cat = await prisma.category.findUnique({
        where: { id: data.categoryId },
        select: { id: true },
      });
      if (!cat) {
        return NextResponse.json({ error: "Selected category does not exist." }, { status: 400 });
      }
    }

    const updateData: Prisma.CourseUncheckedUpdateInput = {};
    if (data.title !== undefined) updateData.title = data.title;
    if (data.slug !== undefined) updateData.slug = data.slug;
    if (data.shortDescription !== undefined) updateData.shortDescription = data.shortDescription;
    if (data.description !== undefined) updateData.description = data.description;
    if (data.thumbnail !== undefined) updateData.thumbnail = data.thumbnail || "";
    if (data.categoryId !== undefined) updateData.categoryId = data.categoryId;
    if (data.instructorName !== undefined) updateData.instructorName = data.instructorName;
    if (data.instructorDesignation !== undefined) {
      updateData.instructorDesignation = data.instructorDesignation || null;
    }
    if (data.instructorBio !== undefined) updateData.instructorBio = data.instructorBio || null;
    if (data.instructorPhoto !== undefined) updateData.instructorPhoto = data.instructorPhoto || null;
    if (data.duration !== undefined) updateData.duration = data.duration;
    if (data.level !== undefined) updateData.level = data.level;
    if (data.courseType !== undefined) updateData.courseType = data.courseType;
    if (data.price !== undefined) updateData.price = data.price;
    if (data.language !== undefined) updateData.language = data.language;
    if (data.learningOutcomes !== undefined) updateData.learningOutcomes = data.learningOutcomes;
    if (data.requirements !== undefined) updateData.requirements = data.requirements;
    if (data.targetAudience !== undefined) updateData.targetAudience = data.targetAudience;
    if (data.curriculum !== undefined) {
      updateData.curriculum =
        data.curriculum && data.curriculum.length > 0 ? data.curriculum : Prisma.JsonNull;
    }
    if (data.enrollmentUrl !== undefined) updateData.enrollmentUrl = data.enrollmentUrl || null;
    if (data.isFeatured !== undefined) updateData.isFeatured = data.isFeatured;
    if (data.isPublished !== undefined) updateData.isPublished = data.isPublished;

    const updated = await prisma.$transaction(async (tx) => {
      if (incomingFramework) {
        const fwPayload = buildCareerFrameworkDbPayload(incomingFramework);
        await tx.courseCareerFramework.upsert({
          where: { courseId: id },
          create: { courseId: id, ...fwPayload },
          update: fwPayload,
        });
      }

      return tx.course.update({
        where: { id },
        data: updateData,
        include: {
          category: { select: { id: true, name: true, slug: true } },
          careerFramework: {
            select: { completedSectionsCount: true, needsReviewCount: true },
          },
        },
      });
    });

    revalidatePath("/");
    revalidatePath("/courses");
    revalidatePath("/categories");
    revalidatePath(`/courses/${existing.slug}`);
    revalidatePath(`/courses/${updated.slug}`);
    revalidatePath("/admin/dashboard");
    revalidatePath("/admin/courses");

    return NextResponse.json({
      ...updated,
      price: updated.price !== null ? Number(updated.price) : null,
    });
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
      return NextResponse.json(
        { error: "Another course already uses this slug." },
        { status: 409 }
      );
    }
    console.error("Admin update course error:", err);
    return NextResponse.json({ error: "Failed to update course." }, { status: 500 });
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  const { error } = await requireAdminApi();
  if (error) return error;

  const { id } = await context.params;
  try {
    const deleted = await prisma.course.delete({
      where: { id },
      select: { id: true, slug: true },
    });

    revalidatePath("/");
    revalidatePath("/courses");
    revalidatePath("/categories");
    revalidatePath(`/courses/${deleted.slug}`);
    revalidatePath("/admin/dashboard");
    revalidatePath("/admin/courses");

    return NextResponse.json({ success: true, id: deleted.id });
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2025") {
      return NextResponse.json({ error: "Course not found." }, { status: 404 });
    }
    console.error("Admin delete course error:", err);
    return NextResponse.json({ error: "Failed to delete course." }, { status: 500 });
  }
}

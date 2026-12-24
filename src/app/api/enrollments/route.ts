import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { courseEnrollmentSchema } from "@/lib/validations/enrollment";

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rateLimit = checkRateLimit(`enroll:${ip}`, 10, 10 * 60 * 1000);
    if (!rateLimit.allowed) {
      return NextResponse.json(
        {
          error:
            "Too many enrollment requests submitted recently. Please try again shortly.",
        },
        {
          status: 429,
          headers: { "Retry-After": String(rateLimit.retryAfterSeconds) },
        }
      );
    }

    const body = await request.json().catch(() => null);
    const parsed = courseEnrollmentSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ||
            "Please check your enrollment details.",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    if (parsed.data.courseId.startsWith("demo-")) {
      return NextResponse.json(
        {
          error:
            "Enrollment submissions are unavailable while viewing demo catalog data. Please verify the database connection.",
        },
        { status: 503 }
      );
    }

    const course = await prisma.course.findFirst({
      where: {
        id: parsed.data.courseId,
        isPublished: true,
      },
      select: {
        id: true,
        title: true,
        slug: true,
      },
    });

    if (!course) {
      return NextResponse.json(
        { error: "This course is no longer available for enrollment." },
        { status: 404 }
      );
    }

    const enrollment = await prisma.courseEnrollment.create({
      data: {
        courseId: course.id,
        courseTitle: course.title,
        courseSlug: course.slug,
        name: parsed.data.name,
        email: parsed.data.email,
        phone: parsed.data.phone,
      },
      select: {
        id: true,
        createdAt: true,
      },
    });

    revalidatePath("/admin/enrollments");
    revalidatePath("/admin/dashboard");

    return NextResponse.json(
      { success: true, id: enrollment.id },
      { status: 201 }
    );
  } catch (error) {
    console.error("Enrollment submission error:", error);

    if (error instanceof Prisma.PrismaClientInitializationError) {
      if (
        error.errorCode === "P1000" ||
        error.message.includes("Authentication failed")
      ) {
        return NextResponse.json(
          {
            error:
              "Database authentication failed. Please check DATABASE_URL credentials.",
          },
          { status: 500 }
        );
      }
      if (
        error.errorCode === "P1001" ||
        error.errorCode === "P1002" ||
        error.message.includes("Can't reach database server")
      ) {
        return NextResponse.json(
          {
            error:
              "Database is temporarily unreachable. Please try again shortly.",
          },
          { status: 503 }
        );
      }
    }

    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === "P2021") {
        return NextResponse.json(
          {
            error:
              "Enrollment table is missing in the database. Run 'npm run db:deploy' to apply the latest migration.",
          },
          { status: 500 }
        );
      }
      if (error.code === "P1000") {
        return NextResponse.json(
          {
            error:
              "Database authentication failed. Please check DATABASE_URL credentials.",
          },
          { status: 500 }
        );
      }
      if (error.code === "P1001" || error.code === "P1002") {
        return NextResponse.json(
          {
            error:
              "Database is temporarily unreachable. Please try again shortly.",
          },
          { status: 503 }
        );
      }
    }

    return NextResponse.json(
      { error: "Failed to submit enrollment request. Please try again later." },
      { status: 500 }
    );
  }
}

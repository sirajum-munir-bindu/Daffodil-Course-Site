import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import type {
  CourseEnrollmentItem,
  EnrollmentFilters,
  PaginatedResult,
} from "@/types";

function buildEnrollmentWhere(
  filters: Pick<EnrollmentFilters, "q" | "courseId">
): Prisma.CourseEnrollmentWhereInput {
  const where: Prisma.CourseEnrollmentWhereInput = {};

  if (filters.courseId && filters.courseId !== "all") {
    where.courseId = filters.courseId;
  }

  const q = filters.q?.trim();
  if (q) {
    where.OR = [
      { name: { contains: q, mode: "insensitive" } },
      { email: { contains: q, mode: "insensitive" } },
      { phone: { contains: q, mode: "insensitive" } },
      { courseTitle: { contains: q, mode: "insensitive" } },
    ];
  }

  return where;
}

export async function getAdminEnrollments(
  filters: EnrollmentFilters = {}
): Promise<PaginatedResult<CourseEnrollmentItem>> {
  const page = Math.max(1, filters.page ?? 1);
  const limit = Math.min(100, Math.max(1, filters.limit ?? 20));
  const skip = (page - 1) * limit;
  const where = buildEnrollmentWhere(filters);

  const [items, total] = await Promise.all([
    prisma.courseEnrollment.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip,
      take: limit,
    }),
    prisma.courseEnrollment.count({ where }),
  ]);

  return {
    items: items.map((row) => ({
      ...row,
      createdAt: row.createdAt.toISOString(),
    })),
    total,
    page,
    limit,
    totalPages: Math.max(1, Math.ceil(total / limit)),
  };
}

export async function getAllEnrollmentsForExport(
  filters: Pick<EnrollmentFilters, "q" | "courseId"> = {}
): Promise<CourseEnrollmentItem[]> {
  const where = buildEnrollmentWhere(filters);
  const rows = await prisma.courseEnrollment.findMany({
    where,
    orderBy: { createdAt: "desc" },
  });
  return rows.map((row) => ({
    ...row,
    createdAt: row.createdAt.toISOString(),
  }));
}

export async function getEnrollmentCourseOptions(): Promise<
  Array<{ id: string; title: string }>
> {
  try {
    return await prisma.course.findMany({
      select: { id: true, title: true },
      orderBy: { title: "asc" },
    });
  } catch {
    return [];
  }
}

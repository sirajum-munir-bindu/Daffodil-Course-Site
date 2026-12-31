import type { Prisma } from "@prisma/client";
import { serializeCareerFramework } from "@/lib/career-framework";
import {
  getDemoAllPublishedCourses,
  getDemoCourseBySlug,
  getDemoFeaturedCourses,
  getDemoHomeStats,
  getDemoPublishedCourses,
  getDemoPublishedCourseSlugs,
  getDemoRelatedCourses,
} from "@/lib/demo-data";
import { prisma } from "@/lib/prisma";
import { toStringArray } from "@/lib/utils";
import type {
  CourseCardData,
  CourseDetailData,
  CourseFilters,
  CurriculumModule,
  HomeStats,
  PaginatedResult,
} from "@/types";

const courseCardSelect = {
  id: true,
  title: true,
  slug: true,
  shortDescription: true,
  thumbnail: true,
  instructorName: true,
  instructorDesignation: true,
  instructorPhoto: true,
  duration: true,
  level: true,
  courseType: true,
  price: true,
  language: true,
  isFeatured: true,
  isPublished: true,
  createdAt: true,
  category: {
    select: {
      id: true,
      name: true,
      slug: true,
    },
  },
  careerFramework: {
    select: {
      completedSectionsCount: true,
      needsReviewCount: true,
    },
  },
} satisfies Prisma.CourseSelect;

type RawCourseCard = Prisma.CourseGetPayload<{ select: typeof courseCardSelect }>;

function serializeCourseCard(course: RawCourseCard): CourseCardData {
  return {
    id: course.id,
    title: course.title,
    slug: course.slug,
    shortDescription: course.shortDescription,
    thumbnail: course.thumbnail,
    category: course.category,
    instructorName: course.instructorName,
    instructorDesignation: course.instructorDesignation,
    instructorPhoto: course.instructorPhoto,
    duration: course.duration,
    level: course.level,
    courseType: course.courseType,
    price: course.price !== null ? Number(course.price) : null,
    language: course.language,
    isFeatured: course.isFeatured,
    isPublished: course.isPublished,
    createdAt: course.createdAt.toISOString(),
    careerCompletion: {
      completed: course.careerFramework?.completedSectionsCount ?? 0,
      total: 6,
      needsReview: course.careerFramework?.needsReviewCount ?? 0,
    },
  };
}

function parseCurriculum(value: unknown): CurriculumModule[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is Record<string, unknown> => typeof item === "object" && item !== null)
    .map((item) => ({
      title: typeof item.title === "string" ? item.title : "Module",
      duration: typeof item.duration === "string" ? item.duration : undefined,
      topics: toStringArray(item.topics),
    }))
    .filter((mod) => mod.topics.length > 0);
}

export async function getHomeStats(): Promise<HomeStats> {
  if (!process.env.DATABASE_URL) {
    return getDemoHomeStats();
  }

  try {
    const [totalCourses, totalCategories, featuredCount, distinctTypes] = await Promise.all([
      prisma.course.count({ where: { isPublished: true } }),
      prisma.category.count(),
      prisma.course.count({ where: { isPublished: true, isFeatured: true } }),
      prisma.course.findMany({
        where: { isPublished: true },
        select: { courseType: true },
        distinct: ["courseType"],
      }),
    ]);

    return {
      totalCourses,
      totalCategories,
      totalPrograms: distinctTypes.length,
      featuredCount,
    };
  } catch {
    return getDemoHomeStats();
  }
}

export async function getFeaturedCourses(limit = 6): Promise<CourseCardData[]> {
  if (!process.env.DATABASE_URL) {
    return getDemoFeaturedCourses(limit);
  }

  try {
    const courses = await prisma.course.findMany({
      where: { isPublished: true, isFeatured: true },
      orderBy: { createdAt: "desc" },
      take: limit,
      select: courseCardSelect,
    });
    return courses.map(serializeCourseCard);
  } catch {
    return getDemoFeaturedCourses(limit);
  }
}

function buildPublicCourseWhere(filters: CourseFilters): Prisma.CourseWhereInput {
  const andConditions: Prisma.CourseWhereInput[] = [{ isPublished: true }];

  if (filters.q && filters.q.trim()) {
    const query = filters.q.trim();
    const tokens = query.split(/\s+/).filter((token) => token.length >= 2);
    const buildTextMatch = (term: string): Prisma.CourseWhereInput => ({
      OR: [
        { title: { contains: term, mode: "insensitive" } },
        { shortDescription: { contains: term, mode: "insensitive" } },
        { description: { contains: term, mode: "insensitive" } },
        { instructorName: { contains: term, mode: "insensitive" } },
        { category: { name: { contains: term, mode: "insensitive" } } },
      ],
    });

    if (tokens.length > 1) {
      andConditions.push({
        OR: [buildTextMatch(query), { AND: tokens.map(buildTextMatch) }],
      });
    } else {
      andConditions.push(buildTextMatch(query));
    }
  }

  if (filters.category && filters.category !== "all") {
    andConditions.push({
      category: { slug: filters.category },
    });
  }

  if (filters.level && filters.level !== "all") {
    andConditions.push({ level: { equals: filters.level, mode: "insensitive" } });
  }

  if (filters.courseType && filters.courseType !== "all") {
    andConditions.push({ courseType: { equals: filters.courseType, mode: "insensitive" } });
  }

  if (filters.featured) {
    andConditions.push({ isFeatured: true });
  }

  switch (filters.priceFilter) {
    case "free":
      andConditions.push({ OR: [{ price: 0 }, { price: null }] });
      break;
    case "paid":
      andConditions.push({ price: { gt: 0 } });
      break;
    case "under-5000":
      andConditions.push({ price: { gt: 0, lt: 5000 } });
      break;
    case "5000-15000":
      andConditions.push({ price: { gte: 5000, lte: 15000 } });
      break;
    case "over-15000":
      andConditions.push({ price: { gt: 15000 } });
      break;
    default:
      break;
  }

  return { AND: andConditions };
}

function buildSortOrder(sort: CourseFilters["sort"]): Prisma.CourseOrderByWithRelationInput {
  switch (sort) {
    case "oldest":
      return { createdAt: "asc" };
    case "title-asc":
      return { title: "asc" };
    case "title-desc":
      return { title: "desc" };
    case "newest":
    default:
      return { createdAt: "desc" };
  }
}

export async function getPublishedCourses(
  filters: CourseFilters = {}
): Promise<PaginatedResult<CourseCardData>> {
  if (!process.env.DATABASE_URL) {
    return getDemoPublishedCourses(filters);
  }

  const page = Math.max(1, Number(filters.page) || 1);
  const limit = Math.min(250, Math.max(1, Number(filters.limit) || 9));
  const where = buildPublicCourseWhere(filters);
  const orderBy = buildSortOrder(filters.sort);

  try {
    const [total, courses] = await Promise.all([
      prisma.course.count({ where }),
      prisma.course.findMany({
        where,
        orderBy,
        skip: (page - 1) * limit,
        take: limit,
        select: courseCardSelect,
      }),
    ]);

    return {
      items: courses.map(serializeCourseCard),
      total,
      page,
      limit,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    };
  } catch {
    return getDemoPublishedCourses(filters);
  }
}

export async function getCourseBySlug(slug: string, includeDraft = false): Promise<CourseDetailData | null> {
  if (!process.env.DATABASE_URL) {
    return getDemoCourseBySlug(slug, includeDraft);
  }

  let course;
  try {
    course = await prisma.course.findFirst({
      where: includeDraft ? { slug } : { slug, isPublished: true },
      include: {
        category: {
          select: {
            id: true,
            name: true,
            slug: true,
          },
        },
        careerFramework: true,
      },
    });
  } catch {
    return getDemoCourseBySlug(slug, includeDraft);
  }

  if (!course) return null;

  const careerFramework = serializeCareerFramework(course.careerFramework);

  return {
    id: course.id,
    title: course.title,
    slug: course.slug,
    shortDescription: course.shortDescription,
    description: course.description,
    thumbnail: course.thumbnail,
    category: course.category,
    instructorName: course.instructorName,
    instructorDesignation: course.instructorDesignation,
    instructorBio: course.instructorBio,
    instructorPhoto: course.instructorPhoto,
    duration: course.duration,
    level: course.level,
    courseType: course.courseType,
    price: course.price !== null ? Number(course.price) : null,
    language: course.language,
    learningOutcomes: toStringArray(course.learningOutcomes),
    requirements: toStringArray(course.requirements),
    targetAudience: toStringArray(course.targetAudience),
    curriculum: parseCurriculum(course.curriculum),
    enrollmentUrl: course.enrollmentUrl,
    isFeatured: course.isFeatured,
    isPublished: course.isPublished,
    createdAt: course.createdAt.toISOString(),
    updatedAt: course.updatedAt.toISOString(),
    careerFramework,
    careerCompletion: {
      completed: careerFramework?.completedSectionsCount ?? 0,
      total: 6,
      needsReview: careerFramework?.needsReviewCount ?? 0,
    },
  };
}

export async function getRelatedCourses(
  categoryId: string,
  excludeCourseId: string,
  limit = 3
): Promise<CourseCardData[]> {
  if (!process.env.DATABASE_URL) {
    return getDemoRelatedCourses(categoryId, excludeCourseId, limit);
  }

  try {
    const courses = await prisma.course.findMany({
      where: {
        isPublished: true,
        categoryId,
        id: { not: excludeCourseId },
      },
      orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
      take: limit,
      select: courseCardSelect,
    });
    return courses.map(serializeCourseCard);
  } catch {
    return getDemoRelatedCourses(categoryId, excludeCourseId, limit);
  }
}

export async function getAdminCourseById(id: string): Promise<CourseDetailData | null> {
  const course = await prisma.course.findUnique({
    where: { id },
    include: {
      category: {
        select: {
          id: true,
          name: true,
          slug: true,
        },
      },
      careerFramework: true,
    },
  });

  if (!course) return null;

  const careerFramework = serializeCareerFramework(course.careerFramework);

  return {
    id: course.id,
    title: course.title,
    slug: course.slug,
    shortDescription: course.shortDescription,
    description: course.description,
    thumbnail: course.thumbnail,
    category: course.category,
    instructorName: course.instructorName,
    instructorDesignation: course.instructorDesignation,
    instructorBio: course.instructorBio,
    instructorPhoto: course.instructorPhoto,
    duration: course.duration,
    level: course.level,
    courseType: course.courseType,
    price: course.price !== null ? Number(course.price) : null,
    language: course.language,
    learningOutcomes: toStringArray(course.learningOutcomes),
    requirements: toStringArray(course.requirements),
    targetAudience: toStringArray(course.targetAudience),
    curriculum: parseCurriculum(course.curriculum),
    enrollmentUrl: course.enrollmentUrl,
    isFeatured: course.isFeatured,
    isPublished: course.isPublished,
    createdAt: course.createdAt.toISOString(),
    updatedAt: course.updatedAt.toISOString(),
    careerFramework,
    careerCompletion: {
      completed: careerFramework?.completedSectionsCount ?? 0,
      total: 6,
      needsReview: careerFramework?.needsReviewCount ?? 0,
    },
  };
}

export async function getAdminCourses(options: {
  q?: string;
  categoryId?: string;
  status?: "all" | "published" | "draft";
  featured?: "all" | "featured";
  page?: number;
  limit?: number;
}): Promise<PaginatedResult<CourseCardData>> {
  const page = Math.max(1, Number(options.page) || 1);
  const limit = Math.min(50, Math.max(1, Number(options.limit) || 10));
  const andConditions: Prisma.CourseWhereInput[] = [];

  if (options.q?.trim()) {
    const query = options.q.trim();
    andConditions.push({
      OR: [
        { title: { contains: query, mode: "insensitive" } },
        { instructorName: { contains: query, mode: "insensitive" } },
        { slug: { contains: query, mode: "insensitive" } },
        { category: { name: { contains: query, mode: "insensitive" } } },
      ],
    });
  }

  if (options.categoryId && options.categoryId !== "all") {
    andConditions.push({ categoryId: options.categoryId });
  }

  if (options.status === "published") {
    andConditions.push({ isPublished: true });
  } else if (options.status === "draft") {
    andConditions.push({ isPublished: false });
  }

  if (options.featured === "featured") {
    andConditions.push({ isFeatured: true });
  }

  const where: Prisma.CourseWhereInput = andConditions.length > 0 ? { AND: andConditions } : {};

  const [total, courses] = await Promise.all([
    prisma.course.count({ where }),
    prisma.course.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
      select: courseCardSelect,
    }),
  ]);

  return {
    items: courses.map(serializeCourseCard),
    total,
    page,
    limit,
    totalPages: Math.max(1, Math.ceil(total / limit)),
  };
}

export async function getAllPublishedCourseSlugs(): Promise<
  Array<{ slug: string; updatedAt: Date; thumbnail: string }>
> {
  if (!process.env.DATABASE_URL) {
    return getDemoPublishedCourseSlugs();
  }

  try {
    return await prisma.course.findMany({
      where: { isPublished: true },
      select: { slug: true, updatedAt: true, thumbnail: true },
      orderBy: { updatedAt: "desc" },
    });
  } catch {
    return getDemoPublishedCourseSlugs();
  }
}

export interface CourseIndexEntry {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  category: {
    id: string;
    name: string;
    slug: string;
  };
  instructorName: string;
  instructorDesignation: string | null;
  duration: string;
  level: string;
  courseType: string;
  price: number | null;
  language: string;
  learningOutcomes: string[];
  curriculum: CurriculumModule[];
  enrollmentUrl: string | null;
  isFeatured: boolean;
  updatedAt: string;
}

export async function getAllPublishedCoursesForIndex(): Promise<CourseIndexEntry[]> {
  if (!process.env.DATABASE_URL) {
    return getDemoAllPublishedCourses().map((course) => ({
      id: course.id,
      title: course.title,
      slug: course.slug,
      shortDescription: course.shortDescription,
      category: course.category,
      instructorName: course.instructorName,
      instructorDesignation: course.instructorDesignation ?? null,
      duration: course.duration,
      level: course.level,
      courseType: course.courseType,
      price: course.price,
      language: course.language,
      learningOutcomes: course.learningOutcomes,
      curriculum: course.curriculum,
      enrollmentUrl: course.enrollmentUrl,
      isFeatured: course.isFeatured,
      updatedAt: course.updatedAt,
    }));
  }

  try {
    const courses = await prisma.course.findMany({
      where: { isPublished: true },
      orderBy: [{ category: { name: "asc" } }, { title: "asc" }],
      select: {
        id: true,
        title: true,
        slug: true,
        shortDescription: true,
        instructorName: true,
        instructorDesignation: true,
        duration: true,
        level: true,
        courseType: true,
        price: true,
        language: true,
        learningOutcomes: true,
        curriculum: true,
        enrollmentUrl: true,
        isFeatured: true,
        updatedAt: true,
        category: {
          select: {
            id: true,
            name: true,
            slug: true,
          },
        },
      },
    });

    return courses.map((course) => ({
      id: course.id,
      title: course.title,
      slug: course.slug,
      shortDescription: course.shortDescription,
      category: course.category,
      instructorName: course.instructorName,
      instructorDesignation: course.instructorDesignation ?? null,
      duration: course.duration,
      level: course.level,
      courseType: course.courseType,
      price: course.price !== null ? Number(course.price) : null,
      language: course.language,
      learningOutcomes: toStringArray(course.learningOutcomes),
      curriculum: parseCurriculum(course.curriculum),
      enrollmentUrl: course.enrollmentUrl,
      isFeatured: course.isFeatured,
      updatedAt: course.updatedAt.toISOString(),
    }));
  } catch {
    return getDemoAllPublishedCourses().map((course) => ({
      id: course.id,
      title: course.title,
      slug: course.slug,
      shortDescription: course.shortDescription,
      category: course.category,
      instructorName: course.instructorName,
      instructorDesignation: course.instructorDesignation ?? null,
      duration: course.duration,
      level: course.level,
      courseType: course.courseType,
      price: course.price,
      language: course.language,
      learningOutcomes: course.learningOutcomes,
      curriculum: course.curriculum,
      enrollmentUrl: course.enrollmentUrl,
      isFeatured: course.isFeatured,
      updatedAt: course.updatedAt,
    }));
  }
}

export async function getAdminDashboardStats() {
  const [
    totalCourses,
    publishedCourses,
    draftCourses,
    featuredCourses,
    totalCategories,
    unreadInquiries,
    incompleteCareerCourses,
    publishedIncompleteCareerCourses,
  ] = await Promise.all([
    prisma.course.count(),
    prisma.course.count({ where: { isPublished: true } }),
    prisma.course.count({ where: { isPublished: false } }),
    prisma.course.count({ where: { isFeatured: true } }),
    prisma.category.count(),
    prisma.contactInquiry.count({ where: { isRead: false } }),
    prisma.course.count({
      where: {
        OR: [
          { careerFramework: { is: null } },
          { careerFramework: { is: { completedSectionsCount: { lt: 6 } } } },
        ],
      },
    }),
    prisma.course.count({
      where: {
        isPublished: true,
        OR: [
          { careerFramework: { is: null } },
          { careerFramework: { is: { completedSectionsCount: { lt: 6 } } } },
        ],
      },
    }),
  ]);

  return {
    totalCourses,
    publishedCourses,
    draftCourses,
    featuredCourses,
    totalCategories,
    unreadInquiries,
    incompleteCareerCourses,
    publishedIncompleteCareerCourses,
  };
}

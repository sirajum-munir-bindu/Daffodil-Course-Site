import { getDemoCategoriesWithCount } from "@/lib/demo-data";
import { prisma } from "@/lib/prisma";
import type { CategoryWithCount } from "@/types";

export async function getCategoriesWithPublishedCount(): Promise<CategoryWithCount[]> {
  if (!process.env.DATABASE_URL) {
    return getDemoCategoriesWithCount();
  }

  try {
    const categories = await prisma.category.findMany({
      orderBy: { name: "asc" },
      include: {
        _count: {
          select: {
            courses: {
              where: { isPublished: true },
            },
          },
        },
      },
    });

    return categories.map((cat) => ({
      id: cat.id,
      name: cat.name,
      slug: cat.slug,
      description: cat.description,
      icon: cat.icon,
      image: cat.image,
      courseCount: cat._count.courses,
      createdAt: cat.createdAt.toISOString(),
      updatedAt: cat.updatedAt.toISOString(),
    }));
  } catch {
    return getDemoCategoriesWithCount();
  }
}

export async function getAdminCategories(): Promise<CategoryWithCount[]> {
  const categories = await prisma.category.findMany({
    orderBy: { name: "asc" },
    include: {
      _count: {
        select: {
          courses: true,
        },
      },
    },
  });

  return categories.map((cat) => ({
    id: cat.id,
    name: cat.name,
    slug: cat.slug,
    description: cat.description,
    icon: cat.icon,
    image: cat.image,
    courseCount: cat._count.courses,
    createdAt: cat.createdAt.toISOString(),
    updatedAt: cat.updatedAt.toISOString(),
  }));
}

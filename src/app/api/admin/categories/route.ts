import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getAdminCategories } from "@/lib/queries/categories";
import { categorySchema } from "@/lib/validations/category";

export async function GET() {
  const { error } = await requireAdminApi();
  if (error) return error;

  try {
    const categories = await getAdminCategories();
    return NextResponse.json({ items: categories });
  } catch (err) {
    console.error("Admin categories list error:", err);
    return NextResponse.json({ error: "Failed to load categories." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const { error } = await requireAdminApi();
  if (error) return error;

  try {
    const body = await request.json().catch(() => null);
    const parsed = categorySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || "Invalid category data.",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const category = await prisma.category.create({
      data: {
        name: parsed.data.name,
        slug: parsed.data.slug,
        description: parsed.data.description || null,
        icon: parsed.data.icon || null,
        image: parsed.data.image || null,
      },
      include: {
        _count: { select: { courses: true } },
      },
    });

    revalidatePath("/");
    revalidatePath("/courses");
    revalidatePath("/categories");
    revalidatePath("/admin/dashboard");
    revalidatePath("/admin/categories");

    return NextResponse.json(
      {
        id: category.id,
        name: category.name,
        slug: category.slug,
        description: category.description,
        icon: category.icon,
        image: category.image,
        courseCount: category._count.courses,
        createdAt: category.createdAt.toISOString(),
        updatedAt: category.updatedAt.toISOString(),
      },
      { status: 201 }
    );
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
      return NextResponse.json(
        { error: "A category with this slug already exists." },
        { status: 409 }
      );
    }
    console.error("Admin create category error:", err);
    return NextResponse.json({ error: "Failed to create category." }, { status: 500 });
  }
}

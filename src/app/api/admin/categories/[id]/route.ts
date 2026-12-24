import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { categoryPatchSchema } from "@/lib/validations/category";

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, context: RouteContext) {
  const { error } = await requireAdminApi();
  if (error) return error;

  const { id } = await context.params;
  try {
    const body = await request.json().catch(() => null);
    const parsed = categoryPatchSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || "Invalid category update.",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const updateData: Prisma.CategoryUpdateInput = {};
    if (parsed.data.name !== undefined) updateData.name = parsed.data.name;
    if (parsed.data.slug !== undefined) updateData.slug = parsed.data.slug;
    if (parsed.data.description !== undefined)
      updateData.description = parsed.data.description || null;
    if (parsed.data.icon !== undefined) updateData.icon = parsed.data.icon || null;
    if (parsed.data.image !== undefined) updateData.image = parsed.data.image || null;

    const updated = await prisma.category.update({
      where: { id },
      data: updateData,
      include: { _count: { select: { courses: true } } },
    });

    revalidatePath("/");
    revalidatePath("/courses");
    revalidatePath("/categories");
    revalidatePath("/admin/dashboard");
    revalidatePath("/admin/categories");

    return NextResponse.json({
      id: updated.id,
      name: updated.name,
      slug: updated.slug,
      description: updated.description,
      icon: updated.icon,
      image: updated.image,
      courseCount: updated._count.courses,
      createdAt: updated.createdAt.toISOString(),
      updatedAt: updated.updatedAt.toISOString(),
    });
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError) {
      if (err.code === "P2025") {
        return NextResponse.json({ error: "Category not found." }, { status: 404 });
      }
      if (err.code === "P2002") {
        return NextResponse.json(
          { error: "Another category already uses this slug." },
          { status: 409 }
        );
      }
    }
    console.error("Admin update category error:", err);
    return NextResponse.json({ error: "Failed to update category." }, { status: 500 });
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  const { error } = await requireAdminApi();
  if (error) return error;

  const { id } = await context.params;
  try {
    const courseCount = await prisma.course.count({ where: { categoryId: id } });
    if (courseCount > 0) {
      return NextResponse.json(
        {
          error: `Cannot delete this category because ${courseCount} course${
            courseCount === 1 ? " is" : "s are"
          } still assigned to it. Reassign or remove them first.`,
        },
        { status: 409 }
      );
    }

    await prisma.category.delete({ where: { id } });

    revalidatePath("/");
    revalidatePath("/courses");
    revalidatePath("/categories");
    revalidatePath("/admin/dashboard");
    revalidatePath("/admin/categories");

    return NextResponse.json({ success: true, id });
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2025") {
      return NextResponse.json({ error: "Category not found." }, { status: 404 });
    }
    console.error("Admin delete category error:", err);
    return NextResponse.json({ error: "Failed to delete category." }, { status: 500 });
  }
}

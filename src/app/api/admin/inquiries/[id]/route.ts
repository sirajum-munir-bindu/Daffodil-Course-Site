import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, context: RouteContext) {
  const { error } = await requireAdminApi();
  if (error) return error;

  const { id } = await context.params;
  try {
    const body = await request.json().catch(() => ({}));
    const isRead = typeof body.isRead === "boolean" ? body.isRead : true;
    const updated = await prisma.contactInquiry.update({
      where: { id },
      data: { isRead },
    });
    revalidatePath("/admin/dashboard");
    revalidatePath("/admin/settings");
    return NextResponse.json({ ...updated, createdAt: updated.createdAt.toISOString() });
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2025") {
      return NextResponse.json({ error: "Inquiry not found." }, { status: 404 });
    }
    return NextResponse.json({ error: "Failed to update inquiry." }, { status: 500 });
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  const { error } = await requireAdminApi();
  if (error) return error;

  const { id } = await context.params;
  try {
    await prisma.contactInquiry.delete({ where: { id } });
    revalidatePath("/admin/dashboard");
    revalidatePath("/admin/settings");
    return NextResponse.json({ success: true });
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2025") {
      return NextResponse.json({ error: "Inquiry not found." }, { status: 404 });
    }
    return NextResponse.json({ error: "Failed to delete inquiry." }, { status: 500 });
  }
}

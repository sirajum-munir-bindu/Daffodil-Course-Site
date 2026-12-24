import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

type RouteContext = { params: Promise<{ id: string }> };

export async function DELETE(_request: Request, context: RouteContext) {
  const { error } = await requireAdminApi();
  if (error) return error;

  const { id } = await context.params;
  try {
    await prisma.courseEnrollment.delete({ where: { id } });
    revalidatePath("/admin/enrollments");
    revalidatePath("/admin/dashboard");
    return NextResponse.json({ success: true });
  } catch (err) {
    if (
      err instanceof Prisma.PrismaClientKnownRequestError &&
      err.code === "P2025"
    ) {
      return NextResponse.json(
        { error: "Enrollment not found." },
        { status: 404 }
      );
    }
    return NextResponse.json(
      { error: "Failed to delete enrollment." },
      { status: 500 }
    );
  }
}

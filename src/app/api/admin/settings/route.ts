import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getSiteSettings, SITE_SETTINGS_KEY } from "@/lib/queries/settings";
import { siteSettingsSchema } from "@/lib/validations/contact";

export async function GET() {
  const { error } = await requireAdminApi();
  if (error) return error;

  const settings = await getSiteSettings();
  return NextResponse.json(settings);
}

export async function PATCH(request: Request) {
  const { error } = await requireAdminApi();
  if (error) return error;

  try {
    const body = await request.json().catch(() => null);
    const parsed = siteSettingsSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || "Invalid settings values.",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    await prisma.siteSetting.upsert({
      where: { key: SITE_SETTINGS_KEY },
      update: { value: parsed.data as unknown as object },
      create: {
        key: SITE_SETTINGS_KEY,
        value: parsed.data as unknown as object,
      },
    });

    revalidatePath("/");
    revalidatePath("/courses");
    revalidatePath("/about");
    revalidatePath("/contact");
    revalidatePath("/admin/settings");

    return NextResponse.json(parsed.data);
  } catch (err) {
    console.error("Admin settings update error:", err);
    return NextResponse.json({ error: "Failed to save settings." }, { status: 500 });
  }
}

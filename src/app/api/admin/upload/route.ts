import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { uploadImageFile } from "@/lib/storage";

export async function POST(request: Request) {
  const { error } = await requireAdminApi();
  if (error) return error;

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Please select an image file to upload." }, { status: 400 });
    }

    const result = await uploadImageFile(file);
    return NextResponse.json(result, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Image upload failed.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

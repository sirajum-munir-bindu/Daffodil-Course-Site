import { NextResponse } from "next/server";
import { generateCareerContent, getAiProviderStatus } from "@/lib/ai/career-generator";
import { requireAdminApi } from "@/lib/auth";
import { aiGenerateRequestSchema } from "@/lib/validations/career-framework";

export async function GET() {
  const { error } = await requireAdminApi();
  if (error) return error;

  return NextResponse.json(getAiProviderStatus());
}

export async function POST(request: Request) {
  const { error } = await requireAdminApi();
  if (error) return error;

  const status = getAiProviderStatus();
  if (!status.configured) {
    return NextResponse.json(
      {
        configured: false,
        error: status.message,
      },
      { status: 503 }
    );
  }

  try {
    const body = await request.json().catch(() => null);
    const parsed = aiGenerateRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || "Invalid AI generation request.",
        },
        { status: 400 }
      );
    }

    if (
      (parsed.data.action === "single_section" ||
        parsed.data.action === "regenerate_section") &&
      !parsed.data.sectionKey
    ) {
      return NextResponse.json(
        { error: "sectionKey is required when generating a single section." },
        { status: 400 }
      );
    }

    const result = await generateCareerContent(parsed.data);
    return NextResponse.json({ configured: true, ...result });
  } catch (err) {
    if (err instanceof Error && err.message === "AI_NOT_CONFIGURED") {
      return NextResponse.json(
        {
          configured: false,
          error: status.message,
        },
        { status: 503 }
      );
    }
    console.error("AI career content generation error:", err);
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "AI generation failed. Please try again or edit manually.",
      },
      { status: 502 }
    );
  }
}

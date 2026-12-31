import { NextResponse } from "next/server";
import { getCategoriesWithPublishedCount } from "@/lib/queries/categories";
import { getAbsoluteUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const categories = await getCategoriesWithPublishedCount();
    const items = categories.map((cat) => ({
      ...cat,
      url: getAbsoluteUrl(`/courses?category=${encodeURIComponent(cat.slug)}`),
    }));
    return NextResponse.json(
      { items },
      {
        headers: {
          "Cache-Control": "public, max-age=120, stale-while-revalidate=300",
          "Access-Control-Allow-Origin": "*",
        },
      }
    );
  } catch (error) {
    console.error("Error fetching categories:", error);
    return NextResponse.json({ error: "Failed to load categories." }, { status: 500 });
  }
}

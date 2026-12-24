import { NextResponse } from "next/server";
import { getCategoriesWithPublishedCount } from "@/lib/queries/categories";

export async function GET() {
  try {
    const categories = await getCategoriesWithPublishedCount();
    return NextResponse.json({ items: categories });
  } catch (error) {
    console.error("Error fetching categories:", error);
    return NextResponse.json({ error: "Failed to load categories." }, { status: 500 });
  }
}

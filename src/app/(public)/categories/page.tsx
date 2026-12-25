import { FolderKanban } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CategoryCard } from "@/components/courses/category-card";
import { Button } from "@/components/ui/button";
import { getCategoriesWithPublishedCount } from "@/lib/queries/categories";
import { getAbsoluteUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Course Categories",
  description:
    "Explore training categories at Skill Jobs including Automotive & EV Engineering, HVAC & MEP, Renewable Energy & Solar, Industrial Sales & Procurement, Plastic & Polymer, Materials Testing & QC, Precision CNC, Lean Operations, and Automation & Robotics.",
  alternates: { canonical: "/categories" },
  openGraph: {
    title: "Course Categories | Skill Jobs",
    description:
      "Browse all engineering and industry training categories from Skill Jobs in Bangladesh.",
    url: getAbsoluteUrl("/categories"),
  },
  twitter: {
    card: "summary_large_image",
    title: "Course Categories | Skill Jobs",
    description:
      "Browse all engineering and industry training categories from Skill Jobs in Bangladesh.",
  },
};

export default async function CategoriesPage() {
  const categories = await getCategoriesWithPublishedCount();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Course Categories | Skill Jobs",
    url: getAbsoluteUrl("/categories"),
    description:
      "Browse all industry and engineering course categories offered by Skill Jobs in Bangladesh.",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: categories.length,
      itemListElement: categories.map((cat, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: cat.name,
        url: getAbsoluteUrl(`/courses?category=${encodeURIComponent(cat.slug)}`),
      })),
    },
  };

  return (
    <div className="bg-slate-50/60 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="border-b border-slate-200/80 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
            Browse by Discipline
          </p>
          <h1 className="mt-1.5 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Course Categories
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm text-slate-600 sm:text-base">
            Select a category to discover curated, industry-aligned programs and compare course
            outcomes, formats, and levels.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        {categories.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <FolderKanban className="mx-auto h-10 w-10 text-slate-400" />
            <h2 className="mt-4 text-lg font-bold text-slate-900">No categories published yet</h2>
            <p className="mt-1 text-sm text-slate-600">
              Categories added through the Skill Jobs admin dashboard will appear here
              automatically.
            </p>
            <Button asChild variant="outline" className="mt-6">
              <Link href="/courses">Explore All Courses</Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

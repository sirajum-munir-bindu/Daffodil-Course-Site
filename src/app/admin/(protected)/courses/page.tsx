import { PlusCircle } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { CoursesTable } from "@/components/admin/courses-table";
import { Button } from "@/components/ui/button";
import { getAdminCategories } from "@/lib/queries/categories";
import { getAdminCourses } from "@/lib/queries/courses";
import { getSiteSettings } from "@/lib/queries/settings";

export const dynamic = "force-dynamic";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function str(val: string | string[] | undefined): string | undefined {
  return typeof val === "string" ? val : undefined;
}

export default async function AdminCoursesPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const sp = await searchParams;
  const statusRaw = str(sp.status);
  const status =
    statusRaw === "published" || statusRaw === "draft" ? statusRaw : "all";
  const featured = str(sp.featured) === "featured" ? "featured" : "all";

  const [coursesData, categories, settings] = await Promise.all([
    getAdminCourses({
      q: str(sp.q),
      categoryId: str(sp.categoryId),
      status,
      featured,
      page: Number(str(sp.page)) || 1,
      limit: 10,
    }),
    getAdminCategories(),
    getSiteSettings(),
  ]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
            Manage Courses
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Create, edit, publish, feature, and organize all Skill Jobs courses.
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/courses/create">
            <PlusCircle className="h-4 w-4" />
            Add New Course
          </Link>
        </Button>
      </div>

      <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-slate-200/70" />}>
        <CoursesTable
          data={coursesData}
          categories={categories}
          currencySymbol={settings.currencySymbol}
        />
      </Suspense>
    </div>
  );
}

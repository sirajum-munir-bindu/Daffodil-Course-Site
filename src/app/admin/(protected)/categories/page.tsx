import { CategoriesManager } from "@/components/admin/categories-manager";
import { getAdminCategories } from "@/lib/queries/categories";

export const dynamic = "force-dynamic";

export default async function AdminCategoriesPage() {
  const categories = await getAdminCategories();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
          Manage Categories
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Create, edit, and organize course categories shown across the platform.
        </p>
      </div>
      <CategoriesManager initialCategories={categories} />
    </div>
  );
}

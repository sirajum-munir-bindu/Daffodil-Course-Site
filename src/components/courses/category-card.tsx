import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { CategoryIcon } from "@/components/shared/category-icon";
import type { CategoryWithCount } from "@/types";

export function CategoryCard({ category }: { category: CategoryWithCount }) {
  return (
    <Link
      href={`/courses?category=${encodeURIComponent(category.slug)}`}
      className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-[0_12px_28px_-14px_rgba(29,78,216,0.2)]"
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-100 transition-colors group-hover:bg-blue-700 group-hover:text-white">
            <CategoryIcon name={category.icon} className="h-5 w-5" />
          </div>
          <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600 transition-colors group-hover:bg-blue-50 group-hover:text-blue-700">
            {category.courseCount} {category.courseCount === 1 ? "course" : "courses"}
          </span>
        </div>

        <h3 className="mt-4 text-base font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
          {category.name}
        </h3>
        {category.description && (
          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-600">
            {category.description}
          </p>
        )}
      </div>

      <div className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-blue-700">
        Explore category
        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </div>
    </Link>
  );
}

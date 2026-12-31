"use client";

import { RotateCcw, Search, SlidersHorizontal, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import {
  COURSE_LEVELS,
  COURSE_TYPES,
  PRICE_FILTERS,
  SORT_OPTIONS,
} from "@/lib/constants";
import type { CategoryWithCount } from "@/types";

interface CourseFiltersBarProps {
  categories: CategoryWithCount[];
  currentQ?: string;
  currentCategory?: string;
  currentLevel?: string;
  currentType?: string;
  currentPrice?: string;
  currentSort?: string;
  currentFeatured?: boolean;
}

export function CourseFiltersBar({
  categories,
  currentQ = "",
  currentCategory = "all",
  currentLevel = "all",
  currentType = "all",
  currentPrice = "all",
  currentSort = "newest",
  currentFeatured = false,
}: CourseFiltersBarProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const [searchInput, setSearchInput] = useState(currentQ);

  function updateParams(updates: Record<string, string | null>) {
    const next = new URLSearchParams();
    if (currentQ) next.set("q", currentQ);
    if (currentCategory && currentCategory !== "all") next.set("category", currentCategory);
    if (currentLevel && currentLevel !== "all") next.set("level", currentLevel);
    if (currentType && currentType !== "all") next.set("type", currentType);
    if (currentPrice && currentPrice !== "all") next.set("price", currentPrice);
    if (currentSort && currentSort !== "newest") next.set("sort", currentSort);
    if (currentFeatured) next.set("featured", "true");

    for (const [key, value] of Object.entries(updates)) {
      if (!value || value === "all" || value === "false") {
        next.delete(key);
      } else {
        next.set(key, value);
      }
    }
    // Reset to page 1 on filter change
    if (!("page" in updates)) {
      next.delete("page");
    }
    const qs = next.toString();
    startTransition(() => {
      router.push(qs ? `/courses?${qs}` : "/courses", { scroll: false });
    });
  }

  function handleSearchSubmit(e: FormEvent) {
    e.preventDefault();
    updateParams({ q: searchInput.trim() || null });
  }

  function handleReset() {
    setSearchInput("");
    startTransition(() => {
      router.push("/courses", { scroll: false });
    });
  }

  const hasActiveFilters =
    Boolean(currentQ) ||
    currentCategory !== "all" ||
    currentLevel !== "all" ||
    currentType !== "all" ||
    currentPrice !== "all" ||
    currentFeatured ||
    currentSort !== "newest";

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs sm:p-5">
      {/* Top search & sort row */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <form onSubmit={handleSearchSubmit} className="relative flex flex-1 flex-col gap-2 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search by title, keyword, instructor, or category..."
              className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20"
            />
          </div>
          <Button type="submit" disabled={isPending} className="h-10 w-full shrink-0 px-5 sm:w-auto">
            Search
          </Button>
        </form>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() =>
              updateParams({ featured: currentFeatured ? null : "true" })
            }
            className={`inline-flex h-10 items-center gap-1.5 rounded-lg border px-3.5 text-xs font-semibold transition cursor-pointer ${
              currentFeatured
                ? "border-blue-600 bg-blue-50 text-blue-700"
                : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            Featured
          </button>

          {hasActiveFilters && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleReset}
              className="h-10 px-3 text-slate-600 hover:text-slate-900"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </Button>
          )}
        </div>
      </div>

      {/* Filter selects */}
      <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4 lg:grid-cols-5">
        <div className="col-span-2 flex flex-col gap-1 lg:col-span-1">
          <label className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            <SlidersHorizontal className="h-3 w-3" />
            Category
          </label>
          <select
            value={currentCategory}
            onChange={(e) => updateParams({ category: e.target.value })}
            disabled={isPending}
            className="h-9.5 w-full min-w-0 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          >
            <option value="all">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.slug}>
                {cat.name} ({cat.courseCount})
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Level
          </label>
          <select
            value={currentLevel}
            onChange={(e) => updateParams({ level: e.target.value })}
            disabled={isPending}
            className="h-9.5 w-full min-w-0 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          >
            <option value="all">All Levels</option>
            {COURSE_LEVELS.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Format
          </label>
          <select
            value={currentType}
            onChange={(e) => updateParams({ type: e.target.value })}
            disabled={isPending}
            className="h-9.5 w-full min-w-0 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          >
            <option value="all">All Formats</option>
            {COURSE_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Tuition
          </label>
          <select
            value={currentPrice}
            onChange={(e) => updateParams({ price: e.target.value })}
            disabled={isPending}
            className="h-9.5 w-full min-w-0 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          >
            {PRICE_FILTERS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Sort By
          </label>
          <select
            value={currentSort}
            onChange={(e) => updateParams({ sort: e.target.value })}
            disabled={isPending}
            className="h-9.5 w-full min-w-0 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {isPending && (
        <p className="mt-3 text-xs font-medium text-blue-700">Updating results...</p>
      )}
    </div>
  );
}

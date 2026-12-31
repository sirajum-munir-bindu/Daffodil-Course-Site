"use client";

import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileSpreadsheet,
  Loader2,
  Pencil,
  PlusCircle,
  Search,
  Sparkles,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useTransition, type FormEvent } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { formatDate, formatPrice } from "@/lib/utils";
import type { CategoryWithCount, CourseCardData, PaginatedResult } from "@/types";

interface CoursesTableProps {
  data: PaginatedResult<CourseCardData>;
  categories: CategoryWithCount[];
  currencySymbol: string;
}

export function CoursesTable({ data, categories, currencySymbol }: CoursesTableProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [searchInput, setSearchInput] = useState(searchParams.get("q") || "");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<CourseCardData | null>(null);
  const [deleting, setDeleting] = useState(false);

  function updateQuery(updates: Record<string, string | null>) {
    const next = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(updates)) {
      if (!value || value === "all") next.delete(key);
      else next.set(key, value);
    }
    if (!("page" in updates)) next.delete("page");
    const qs = next.toString();
    startTransition(() => {
      router.push(qs ? `/admin/courses?${qs}` : "/admin/courses");
    });
  }

  function handleSearch(e: FormEvent) {
    e.preventDefault();
    updateQuery({ q: searchInput.trim() || null });
  }

  async function toggleField(
    course: CourseCardData,
    field: "isPublished" | "isFeatured"
  ) {
    setBusyId(course.id);
    try {
      const res = await fetch(`/api/admin/courses/${course.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ [field]: !course[field] }),
      });
      const payload = await res.json();
      if (!res.ok) {
        toast.error(payload.error || "Update failed.");
        return;
      }
      toast.success(
        field === "isPublished"
          ? !course.isPublished
            ? "Course published."
            : "Course moved to drafts."
          : !course.isFeatured
          ? "Course marked as Featured."
          : "Removed from Featured."
      );
      router.refresh();
    } catch {
      toast.error("Network error while updating course.");
    } finally {
      setBusyId(null);
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/courses/${deleteTarget.id}`, {
        method: "DELETE",
      });
      const payload = await res.json();
      if (!res.ok) {
        toast.error(payload.error || "Failed to delete course.");
        return;
      }
      toast.success("Course deleted permanently.");
      setDeleteTarget(null);
      router.refresh();
    } catch {
      toast.error("Network error while deleting course.");
    } finally {
      setDeleting(false);
    }
  }

  function buildExportHref(format: "csv" | "xlsx") {
    const next = new URLSearchParams(searchParams.toString());
    next.delete("page");
    next.set("format", format);
    return `/api/admin/courses/export?${next.toString()}`;
  }

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <form onSubmit={handleSearch} className="flex flex-1 gap-2">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search title, instructor, slug, or category..."
                className="h-9.5 w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 text-sm focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              />
            </div>
            <Button type="submit" size="sm" className="h-9.5 px-4" disabled={isPending}>
              Search
            </Button>
          </form>

          <div className="flex flex-wrap gap-2">
            <select
              value={searchParams.get("categoryId") || "all"}
              onChange={(e) => updateQuery({ categoryId: e.target.value })}
              className="h-9.5 min-w-0 max-w-full flex-1 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 sm:flex-none"
            >
              <option value="all">All Categories</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>

            <select
              value={searchParams.get("status") || "all"}
              onChange={(e) => updateQuery({ status: e.target.value })}
              className="h-9.5 min-w-0 max-w-full flex-1 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 sm:flex-none"
            >
              <option value="all">All Status</option>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>

            <select
              value={searchParams.get("featured") || "all"}
              onChange={(e) => updateQuery({ featured: e.target.value })}
              className="h-9.5 min-w-0 max-w-full flex-1 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 sm:flex-none"
            >
              <option value="all">All Courses</option>
              <option value="featured">Featured Only</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
          <p className="text-xs text-slate-500">
            Showing <strong className="text-slate-800">{data.total}</strong>{" "}
            {data.total === 1 ? "course" : "courses"} matching current filters.
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <Button asChild size="sm" variant="outline" className="h-8.5 text-xs">
              <a href={buildExportHref("csv")} download>
                <Download className="h-3.5 w-3.5" />
                Export CSV
              </a>
            </Button>
            <Button asChild size="sm" variant="outline" className="h-8.5 text-xs">
              <a href={buildExportHref("xlsx")} download>
                <FileSpreadsheet className="h-3.5 w-3.5" />
                Export Excel
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Table (desktop) & Cards (mobile) */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
        {/* Mobile card list */}
        <div className="divide-y divide-slate-100 md:hidden">
          {data.items.map((course) => (
            <div key={course.id} className="space-y-3 p-4">
              <div className="flex items-start gap-3">
                {course.thumbnail?.trim() ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    referrerPolicy="no-referrer"
                    className="h-14 w-20 shrink-0 rounded-lg border border-slate-200 bg-slate-100 object-cover"
                  />
                ) : (
                  <div className="flex h-14 w-20 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-gradient-to-br from-blue-50 to-slate-100 text-blue-600/70">
                    <BookOpen className="h-5 w-5" aria-hidden="true" />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/admin/courses/${course.id}/edit`}
                    className="line-clamp-2 text-sm font-semibold text-slate-900 hover:text-blue-700"
                  >
                    {course.title}
                  </Link>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {course.category.name} · {formatPrice(course.price, currencySymbol)}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-400">
                    {course.instructorName} · {formatDate(course.createdAt)}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={busyId === course.id}
                    onClick={() => toggleField(course, "isPublished")}
                    className="cursor-pointer disabled:opacity-50"
                  >
                    <Badge variant={course.isPublished ? "success" : "warning"}>
                      {course.isPublished ? "Published" : "Draft"}
                    </Badge>
                  </button>
                  <Link href={`/admin/courses/${course.id}/edit#career-value-editor`}>
                    <Badge
                      variant={
                        (course.careerCompletion?.completed ?? 0) === 6
                          ? "success"
                          : (course.careerCompletion?.needsReview ?? 0) > 0 ||
                            course.isPublished
                          ? "warning"
                          : "secondary"
                      }
                    >
                      Career {course.careerCompletion?.completed ?? 0}/6
                    </Badge>
                  </Link>
                  <button
                    type="button"
                    disabled={busyId === course.id}
                    onClick={() => toggleField(course, "isFeatured")}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold transition cursor-pointer disabled:opacity-50 ${
                      course.isFeatured
                        ? "bg-blue-100 text-blue-800"
                        : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                    }`}
                  >
                    <Sparkles className="h-3 w-3" />
                    {course.isFeatured ? "Featured" : "Standard"}
                  </button>
                </div>

                <div className="inline-flex items-center gap-1">
                  {course.isPublished && (
                    <Button asChild size="icon" variant="ghost" title="View Live">
                      <Link href={`/courses/${course.slug}`} target="_blank">
                        <ExternalLink className="h-4 w-4 text-slate-500" />
                      </Link>
                    </Button>
                  )}
                  <Button asChild size="icon" variant="ghost" title="Edit Course">
                    <Link href={`/admin/courses/${course.id}/edit`}>
                      <Pencil className="h-4 w-4 text-blue-700" />
                    </Link>
                  </Button>
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    title="Delete Course"
                    onClick={() => setDeleteTarget(course)}
                  >
                    <Trash2 className="h-4 w-4 text-red-600" />
                  </Button>
                </div>
              </div>
            </div>
          ))}

          {data.items.length === 0 && (
            <div className="px-6 py-12 text-center">
              <p className="text-sm font-medium text-slate-700">No courses found</p>
              <p className="mt-1 text-xs text-slate-500">
                Try adjusting filters or create a new course.
              </p>
              <Button asChild size="sm" className="mt-4">
                <Link href="/admin/courses/create">
                  <PlusCircle className="h-4 w-4" />
                  Create Course
                </Link>
              </Button>
            </div>
          )}
        </div>

        {/* Desktop table */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-5 py-3.5">Course</th>
                <th className="px-4 py-3.5">Category</th>
                <th className="px-4 py-3.5">Tuition</th>
                <th className="px-4 py-3.5">Career Value</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5">Featured</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {data.items.map((course) => (
                <tr key={course.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      {course.thumbnail?.trim() ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={course.thumbnail}
                          alt={course.title}
                          referrerPolicy="no-referrer"
                          className="h-11 w-16 shrink-0 rounded-lg object-cover border border-slate-200 bg-slate-100"
                        />
                      ) : (
                        <div className="flex h-11 w-16 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-gradient-to-br from-blue-50 to-slate-100 text-blue-600/70">
                          <BookOpen className="h-4 w-4" aria-hidden="true" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <Link
                          href={`/admin/courses/${course.id}/edit`}
                          className="block max-w-[260px] truncate font-semibold text-slate-900 hover:text-blue-700"
                        >
                          {course.title}
                        </Link>
                        <p className="text-xs text-slate-500">
                          {course.instructorName} · {formatDate(course.createdAt)}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-4 text-xs font-medium text-slate-700">
                    {course.category.name}
                  </td>

                  <td className="px-4 py-4 text-xs font-semibold text-slate-800">
                    {formatPrice(course.price, currencySymbol)}
                  </td>

                  <td className="px-4 py-4">
                    <Link
                      href={`/admin/courses/${course.id}/edit#career-value-editor`}
                      className="inline-flex flex-col gap-1"
                      title="Edit 6 Career Value sections"
                    >
                      <Badge
                        variant={
                          (course.careerCompletion?.completed ?? 0) === 6
                            ? "success"
                            : (course.careerCompletion?.needsReview ?? 0) > 0 ||
                              course.isPublished
                            ? "warning"
                            : "secondary"
                        }
                      >
                        {course.careerCompletion?.completed ?? 0}/6 Done
                      </Badge>
                      {(course.careerCompletion?.needsReview ?? 0) > 0 && (
                        <span className="text-[11px] font-medium text-amber-700">
                          {course.careerCompletion?.needsReview} to review
                        </span>
                      )}
                    </Link>
                  </td>

                  <td className="px-4 py-4">
                    <button
                      type="button"
                      disabled={busyId === course.id}
                      onClick={() => toggleField(course, "isPublished")}
                      className="cursor-pointer disabled:opacity-50"
                      title="Click to toggle publish status"
                    >
                      <Badge variant={course.isPublished ? "success" : "warning"}>
                        {course.isPublished ? "Published" : "Draft"}
                      </Badge>
                    </button>
                  </td>

                  <td className="px-4 py-4">
                    <button
                      type="button"
                      disabled={busyId === course.id}
                      onClick={() => toggleField(course, "isFeatured")}
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold transition cursor-pointer disabled:opacity-50 ${
                        course.isFeatured
                          ? "bg-blue-100 text-blue-800"
                          : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                      }`}
                    >
                      <Sparkles className="h-3 w-3" />
                      {course.isFeatured ? "Featured" : "Standard"}
                    </button>
                  </td>

                  <td className="px-5 py-4 text-right">
                    <div className="inline-flex items-center gap-1">
                      {course.isPublished && (
                        <Button asChild size="icon" variant="ghost" title="View Live">
                          <Link href={`/courses/${course.slug}`} target="_blank">
                            <ExternalLink className="h-4 w-4 text-slate-500" />
                          </Link>
                        </Button>
                      )}
                      <Button asChild size="icon" variant="ghost" title="Edit Course">
                        <Link href={`/admin/courses/${course.id}/edit`}>
                          <Pencil className="h-4 w-4 text-blue-700" />
                        </Link>
                      </Button>
                      <Button
                        type="button"
                        size="icon"
                        variant="ghost"
                        title="Delete Course"
                        onClick={() => setDeleteTarget(course)}
                      >
                        <Trash2 className="h-4 w-4 text-red-600" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}

              {data.items.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-14 text-center">
                    <p className="text-sm font-medium text-slate-700">No courses found</p>
                    <p className="mt-1 text-xs text-slate-500">
                      Try adjusting filters or create a new course.
                    </p>
                    <Button asChild size="sm" className="mt-4">
                      <Link href="/admin/courses/create">
                        <PlusCircle className="h-4 w-4" />
                        Create Course
                      </Link>
                    </Button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {data.totalPages > 1 && (
          <div className="flex flex-col gap-3 border-t border-slate-100 px-4 py-3.5 text-xs text-slate-600 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <span>
              Page <strong>{data.page}</strong> of <strong>{data.totalPages}</strong> ({data.total}{" "}
              total)
            </span>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={data.page <= 1 || isPending}
                onClick={() => updateQuery({ page: String(data.page - 1) })}
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                Prev
              </Button>
              <Button
                variant="outline"
                size="sm"
                disabled={data.page >= data.totalPages || isPending}
                onClick={() => updateQuery({ page: String(data.page + 1) })}
              >
                Next
                <ChevronRight className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Delete confirmation dialog */}
      <Dialog open={Boolean(deleteTarget)} onOpenChange={(o) => !o && setDeleteTarget(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Course?</DialogTitle>
            <DialogDescription>
              Are you sure you want to permanently delete{" "}
              <strong className="text-slate-900">{deleteTarget?.title}</strong>? This action
              cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteTarget(null)} disabled={deleting}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={confirmDelete} disabled={deleting}>
              {deleting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Deleting...
                </>
              ) : (
                "Delete Permanently"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

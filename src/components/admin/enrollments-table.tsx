"use client";

import {
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Download,
  Loader2,
  Mail,
  Phone,
  Search,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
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
import { Input } from "@/components/ui/input";
import { formatDate } from "@/lib/utils";
import type { CourseEnrollmentItem, PaginatedResult } from "@/types";

interface EnrollmentsTableProps {
  initialData: PaginatedResult<CourseEnrollmentItem>;
  courses: Array<{ id: string; title: string }>;
}

export function EnrollmentsTable({
  initialData,
  courses,
}: EnrollmentsTableProps) {
  const [data, setData] = useState(initialData);
  const [q, setQ] = useState("");
  const [courseId, setCourseId] = useState("all");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<CourseEnrollmentItem | null>(
    null
  );
  const [busyId, setBusyId] = useState<string | null>(null);
  const isFirstRender = useRef(true);

  const fetchEnrollments = useCallback(
    async (opts?: { q?: string; courseId?: string; page?: number }) => {
      const nextQ = opts?.q ?? q;
      const nextCourseId = opts?.courseId ?? courseId;
      const nextPage = opts?.page ?? page;

      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (nextQ.trim()) params.set("q", nextQ.trim());
        if (nextCourseId && nextCourseId !== "all") {
          params.set("courseId", nextCourseId);
        }
        params.set("page", String(nextPage));
        params.set("limit", "20");

        const res = await fetch(`/api/admin/enrollments?${params.toString()}`);
        const json = await res.json();
        if (!res.ok) {
          toast.error(json.error || "Failed to load enrollments.");
          return;
        }
        setData(json);
      } catch {
        toast.error("Network error while loading enrollments.");
      } finally {
        setLoading(false);
      }
    },
    [q, courseId, page]
  );

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const timer = window.setTimeout(() => {
      fetchEnrollments({ q, courseId, page });
    }, 250);
    return () => window.clearTimeout(timer);
  }, [q, courseId, page, fetchEnrollments]);

  async function handleExportExcel() {
    setExporting(true);
    try {
      const params = new URLSearchParams();
      if (q.trim()) params.set("q", q.trim());
      if (courseId && courseId !== "all") {
        params.set("courseId", courseId);
      }
      const query = params.toString();
      const url = query
        ? `/api/admin/enrollments/export?${query}`
        : "/api/admin/enrollments/export";

      const res = await fetch(url);
      if (!res.ok) {
        const json = await res.json().catch(() => null);
        toast.error(json?.error || "Failed to export Excel file.");
        return;
      }

      const blob = await res.blob();
      const disposition = res.headers.get("content-disposition") || "";
      const match = disposition.match(/filename="([^"]+)"/);
      const filename = match?.[1] || "course-enrollments.xlsx";

      const downloadUrl = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = downloadUrl;
      anchor.download = filename;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(downloadUrl);

      toast.success("Excel file downloaded.");
    } catch {
      toast.error("Network error while exporting Excel.");
    } finally {
      setExporting(false);
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    setBusyId(deleteTarget.id);
    try {
      const res = await fetch(`/api/admin/enrollments/${deleteTarget.id}`, {
        method: "DELETE",
      });
      const json = await res.json().catch(() => null);
      if (!res.ok) {
        toast.error(json?.error || "Failed to delete enrollment.");
        return;
      }
      toast.success("Enrollment record deleted.");
      setDeleteTarget(null);
      await fetchEnrollments({ q, courseId, page });
    } catch {
      toast.error("Network error while deleting enrollment.");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1 sm:max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setPage(1);
              }}
              placeholder="Search name, email, phone, or course..."
              className="pl-9"
            />
          </div>

          <select
            value={courseId}
            onChange={(e) => {
              setCourseId(e.target.value);
              setPage(1);
            }}
            aria-label="Filter by course"
            className="h-10 w-full min-w-0 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-600/20 sm:w-auto sm:max-w-[260px]"
          >
            <option value="all">All Courses</option>
            {courses.map((course) => (
              <option key={course.id} value={course.id}>
                {course.title}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 sm:justify-end sm:gap-3">
          <Badge variant="secondary" className="shrink-0">
            {data.total} {data.total === 1 ? "submission" : "submissions"}
          </Badge>
          <Button
            type="button"
            onClick={handleExportExcel}
            disabled={exporting || data.total === 0}
            className="shrink-0 bg-emerald-600 text-white hover:bg-emerald-700"
          >
            {exporting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Exporting...
              </>
            ) : (
              <>
                <Download className="h-4 w-4" />
                Download Excel
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Table (desktop) & Cards (mobile) */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
        {loading && (
          <div className="flex items-center justify-center gap-2 border-b border-slate-100 bg-slate-50/70 py-2 text-xs text-slate-500">
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
            Refreshing enrollments...
          </div>
        )}

        {data.items.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <ClipboardList className="mx-auto h-10 w-10 text-slate-300" />
            <h2 className="mt-3 text-base font-semibold text-slate-900">
              No enrollment requests yet
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              When learners submit the &ldquo;Enroll Here&rdquo; form on any course
              page, their details will appear here.
            </p>
          </div>
        ) : (
          <>
            {/* Mobile card list */}
            <div className="divide-y divide-slate-100 md:hidden">
              {data.items.map((item) => (
                <div key={item.id} className="space-y-2.5 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-slate-900">
                        {item.name}
                      </p>
                      <Link
                        href={`/courses/${item.courseSlug}`}
                        target="_blank"
                        className="mt-0.5 block truncate text-xs font-medium text-blue-700 hover:underline"
                      >
                        {item.courseTitle}
                      </Link>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => setDeleteTarget(item)}
                      disabled={busyId === item.id}
                      aria-label={`Delete enrollment for ${item.name}`}
                    >
                      <Trash2 className="h-4 w-4 text-slate-400 hover:text-red-600" />
                    </Button>
                  </div>

                  <div className="space-y-1 text-xs text-slate-600">
                    <p className="flex min-w-0 items-center gap-1.5">
                      <Mail className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                      <a href={`mailto:${item.email}`} className="min-w-0 break-all hover:text-blue-700">
                        {item.email}
                      </a>
                    </p>
                    <p className="flex min-w-0 items-center gap-1.5">
                      <Phone className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                      <a href={`tel:${item.phone}`} className="truncate hover:text-blue-700">
                        {item.phone}
                      </a>
                    </p>
                  </div>

                  <p className="text-[11px] text-slate-400">
                    Submitted {formatDate(item.createdAt)}
                  </p>
                </div>
              ))}
            </div>

            {/* Desktop table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-5 py-3.5">Name</th>
                    <th className="px-4 py-3.5">Email</th>
                    <th className="px-4 py-3.5">Phone Number</th>
                    <th className="px-4 py-3.5">Course</th>
                    <th className="px-4 py-3.5">Submitted</th>
                    <th className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {data.items.map((item) => (
                    <tr
                      key={item.id}
                      className="transition-colors hover:bg-slate-50/70"
                    >
                      <td className="px-5 py-3.5 font-semibold text-slate-900">
                        {item.name}
                      </td>
                      <td className="px-4 py-3.5 text-slate-600">
                        <a
                          href={`mailto:${item.email}`}
                          className="hover:text-blue-700 hover:underline"
                        >
                          {item.email}
                        </a>
                      </td>
                      <td className="px-4 py-3.5 text-slate-600 whitespace-nowrap">
                        <a
                          href={`tel:${item.phone}`}
                          className="hover:text-blue-700 hover:underline"
                        >
                          {item.phone}
                        </a>
                      </td>
                      <td className="px-4 py-3.5">
                        <Link
                          href={`/courses/${item.courseSlug}`}
                          target="_blank"
                          className="block max-w-[260px] truncate font-medium text-blue-700 hover:underline"
                        >
                          {item.courseTitle}
                        </Link>
                      </td>
                      <td className="px-4 py-3.5 text-xs text-slate-500 whitespace-nowrap">
                        {formatDate(item.createdAt)}
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => setDeleteTarget(item)}
                          disabled={busyId === item.id}
                          aria-label={`Delete enrollment for ${item.name}`}
                        >
                          <Trash2 className="h-4 w-4 text-slate-400 hover:text-red-600" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>

      {/* Pagination */}
      {data.totalPages > 1 && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-slate-500">
            Page {data.page} of {data.totalPages}
          </p>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={page >= data.totalPages}
              onClick={() => setPage((p) => Math.min(data.totalPages, p + 1))}
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Delete confirmation dialog */}
      <Dialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
      >
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Delete Enrollment?</DialogTitle>
            <DialogDescription>
              This will permanently remove{" "}
              <span className="font-semibold text-slate-900">
                {deleteTarget?.name}
              </span>
              &apos;s enrollment request.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setDeleteTarget(null)}
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={confirmDelete}
              disabled={busyId === deleteTarget?.id}
            >
              {busyId === deleteTarget?.id ? "Deleting..." : "Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FileEdit,
  FolderKanban,
  Mail,
  PlusCircle,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getAdminCourses, getAdminDashboardStats } from "@/lib/queries/courses";
import { getRecentInquiries } from "@/lib/queries/settings";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const [stats, recentCourses, recentInquiries] = await Promise.all([
    getAdminDashboardStats(),
    getAdminCourses({ page: 1, limit: 5 }),
    getRecentInquiries(5),
  ]);

  const kpis = [
    {
      label: "Total Courses",
      value: stats.totalCourses,
      icon: BookOpen,
      tone: "bg-blue-50 text-blue-700",
    },
    {
      label: "Published Courses",
      value: stats.publishedCourses,
      icon: CheckCircle2,
      tone: "bg-emerald-50 text-emerald-700",
    },
    {
      label: "Draft Courses",
      value: stats.draftCourses,
      icon: FileEdit,
      tone: "bg-amber-50 text-amber-700",
    },
    {
      label: "Featured Courses",
      value: stats.featuredCourses,
      icon: Sparkles,
      tone: "bg-indigo-50 text-indigo-700",
    },
    {
      label: "Total Categories",
      value: stats.totalCategories,
      icon: FolderKanban,
      tone: "bg-sky-50 text-sky-700",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
            Dashboard Overview
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Monitor your Skill Jobs course catalog, categories, and incoming inquiries.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button asChild variant="outline">
            <Link href="/admin/enrollments">Enrollments</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/admin/categories">Manage Categories</Link>
          </Button>
          <Button asChild>
            <Link href="/admin/courses/create">
              <PlusCircle className="h-4 w-4" />
              Create Course
            </Link>
          </Button>
        </div>
      </div>

      {/* Completion warning banner for courses missing the 6 Career Value sections */}
      {stats.incompleteCareerCourses > 0 && (
        <div className="flex flex-col justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50/90 p-5 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-amber-950">
                {stats.incompleteCareerCourses}{" "}
                {stats.incompleteCareerCourses === 1 ? "course needs" : "courses need"}{" "}
                Career Value sections completed
              </p>
              <p className="mt-0.5 text-xs text-amber-800">
                {stats.publishedIncompleteCareerCourses > 0
                  ? `${stats.publishedIncompleteCareerCourses} existing published ${
                      stats.publishedIncompleteCareerCourses === 1 ? "course is" : "courses are"
                    } live but still missing required sections (01–06). New drafts cannot be published until all 6 sections are validated.`
                  : "Complete all 6 Career Value & Industry Opportunities sections before publishing draft courses."}
              </p>
            </div>
          </div>
          <Button asChild size="sm" variant="outline" className="shrink-0 border-amber-300 bg-white text-amber-900 hover:bg-amber-100">
            <Link href="/admin/courses">
              Review Courses
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>
      )}

      {/* KPI Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {kpis.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs"
            >
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${item.tone}`}>
                <Icon className="h-5 w-5" />
              </div>
              <p className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900">
                {item.value}
              </p>
              <p className="mt-0.5 text-xs font-medium text-slate-500">{item.label}</p>
            </div>
          );
        })}
      </div>

      {/* Recent Courses & Inquiries */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs lg:col-span-7">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-slate-900">Recent Courses</h2>
            <Link
              href="/admin/courses"
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-800"
            >
              Manage all
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-4 divide-y divide-slate-100">
            {recentCourses.items.length > 0 ? (
              recentCourses.items.map((course) => (
                <div
                  key={course.id}
                  className="flex flex-col justify-between gap-2 py-3.5 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <Link
                      href={`/admin/courses/${course.id}/edit`}
                      className="block truncate text-sm font-semibold text-slate-900 hover:text-blue-700"
                    >
                      {course.title}
                    </Link>
                    <p className="text-xs text-slate-500">
                      {course.category.name} · {course.instructorName} ·{" "}
                      {formatDate(course.createdAt)}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    {course.isFeatured && <Badge variant="default">Featured</Badge>}
                    <Badge variant={course.isPublished ? "success" : "warning"}>
                      {course.isPublished ? "Published" : "Draft"}
                    </Badge>
                  </div>
                </div>
              ))
            ) : (
              <p className="py-8 text-center text-sm text-slate-500">
                No courses yet. Create your first course to populate the catalog.
              </p>
            )}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs lg:col-span-5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-slate-900">Recent Inquiries</h2>
              {stats.unreadInquiries > 0 && (
                <Badge variant="default">{stats.unreadInquiries} new</Badge>
              )}
            </div>
            <Link
              href="/admin/settings"
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-800"
            >
              View inbox
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-4 divide-y divide-slate-100">
            {recentInquiries.length > 0 ? (
              recentInquiries.map((inq) => (
                <div key={inq.id} className="py-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-sm font-semibold text-slate-900">{inq.subject}</p>
                    {!inq.isRead && (
                      <span className="h-2 w-2 shrink-0 rounded-full bg-blue-600" />
                    )}
                  </div>
                  <p className="mt-0.5 truncate text-xs text-slate-500">
                    {inq.name} ({inq.email}) · {formatDate(inq.createdAt)}
                  </p>
                </div>
              ))
            ) : (
              <div className="py-8 text-center">
                <Mail className="mx-auto h-7 w-7 text-slate-300" />
                <p className="mt-2 text-sm text-slate-500">No contact inquiries yet.</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

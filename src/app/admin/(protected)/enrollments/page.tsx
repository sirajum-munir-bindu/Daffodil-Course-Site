import { EnrollmentsTable } from "@/components/admin/enrollments-table";
import {
  getAdminEnrollments,
  getEnrollmentCourseOptions,
} from "@/lib/queries/enrollments";

export const dynamic = "force-dynamic";

export default async function AdminEnrollmentsPage() {
  const [initialData, courses] = await Promise.all([
    getAdminEnrollments({ page: 1, limit: 20 }).catch(() => ({
      items: [],
      total: 0,
      page: 1,
      limit: 20,
      totalPages: 1,
    })),
    getEnrollmentCourseOptions(),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
          Course Enrollments
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          View student enrollment requests submitted from course pages and export
          them to Excel.
        </p>
      </div>

      <EnrollmentsTable initialData={initialData} courses={courses} />
    </div>
  );
}

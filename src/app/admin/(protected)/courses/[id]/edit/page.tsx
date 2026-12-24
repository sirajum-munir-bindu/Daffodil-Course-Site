import { notFound } from "next/navigation";
import { CourseForm } from "@/components/admin/course-form";
import { getAdminCategories } from "@/lib/queries/categories";
import { getAdminCourseById } from "@/lib/queries/courses";

export const dynamic = "force-dynamic";

export default async function EditCoursePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [course, categories] = await Promise.all([
    getAdminCourseById(id),
    getAdminCategories(),
  ]);

  if (!course) {
    notFound();
  }

  return <CourseForm mode="edit" categories={categories} initialCourse={course} />;
}

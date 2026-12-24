import { CourseForm } from "@/components/admin/course-form";
import { getAdminCategories } from "@/lib/queries/categories";

export const dynamic = "force-dynamic";

export default async function CreateCoursePage() {
  const categories = await getAdminCategories();
  return <CourseForm mode="create" categories={categories} />;
}

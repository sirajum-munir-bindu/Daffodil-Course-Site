import { CourseCardSkeleton } from "@/components/courses/course-card-skeleton";
import { Skeleton } from "@/components/ui/skeleton";

export default function CoursesLoading() {
  return (
    <div className="bg-slate-50/60 pb-20">
      <section className="border-b border-slate-200/80 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <Skeleton className="h-3.5 w-28" />
          <Skeleton className="mt-3 h-9 w-64" />
          <Skeleton className="mt-3 h-4 w-full max-w-xl" />
        </div>
      </section>
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <Skeleton className="h-36 w-full rounded-2xl" />
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <CourseCardSkeleton key={idx} />
          ))}
        </div>
      </div>
    </div>
  );
}

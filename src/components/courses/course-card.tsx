import { ArrowRight, BookOpen, Clock, Layers, User2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { shouldSkipImageOptimization } from "@/lib/image-hosts";
import { formatPrice } from "@/lib/utils";
import type { CourseCardData } from "@/types";

interface CourseCardProps {
  course: CourseCardData;
  currencySymbol?: string;
}

export function CourseCard({ course, currencySymbol = "৳" }: CourseCardProps) {
  const isFree = course.price !== null && course.price <= 0;
  const thumbnailSrc = course.thumbnail?.trim() || "";
  const unoptimizedThumbnail = shouldSkipImageOptimization(thumbnailSrc);
  const unoptimizedInstructorPhoto = shouldSkipImageOptimization(
    course.instructorPhoto
  );

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-[0_12px_30px_-12px_rgba(29,78,216,0.16)]">
      {/* Thumbnail */}
      <Link
        href={`/courses/${course.slug}`}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-slate-100"
      >
        {thumbnailSrc ? (
          <Image
            src={thumbnailSrc}
            alt={`${course.title} — ${course.category.name} course at Skill Jobs`}
            fill
            loading="lazy"
            unoptimized={unoptimizedThumbnail}
            referrerPolicy={unoptimizedThumbnail ? "no-referrer" : undefined}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-blue-700 via-blue-600 to-sky-500 px-6 text-center text-white">
            <BookOpen className="h-9 w-9 text-white/85" aria-hidden="true" />
            <span className="line-clamp-1 text-xs font-semibold uppercase tracking-wider text-white/90">
              {course.category.name}
            </span>
          </div>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent opacity-60" />

        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <Badge variant="success" className="bg-white/95 text-emerald-700 backdrop-blur-xs">
            {course.isPublished ? "Enrollment Open" : "Draft"}
          </Badge>
        </div>

        <div className="absolute bottom-3 left-3">
          <span className="inline-flex items-center rounded-md bg-slate-950/75 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-xs">
            {course.courseType}
          </span>
        </div>
      </Link>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <Link
            href={`/courses?category=${encodeURIComponent(course.category.slug)}`}
            className="text-xs font-semibold uppercase tracking-wide text-blue-700 hover:text-blue-800 transition-colors"
          >
            {course.category.name}
          </Link>
          <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
            <Layers className="h-3 w-3" />
            {course.level}
          </span>
        </div>

        <h3 className="mt-2.5 line-clamp-2 text-[17px] font-bold leading-snug tracking-tight text-slate-900 group-hover:text-blue-700 transition-colors">
          <Link href={`/courses/${course.slug}`}>{course.title}</Link>
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
          {course.shortDescription}
        </p>

        {/* Meta */}
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-100 pt-3.5 text-xs text-slate-500">
          <span className="inline-flex items-center gap-2 font-medium text-slate-700">
            {course.instructorPhoto ? (
              <span className="relative h-5 w-5 shrink-0 overflow-hidden rounded-full ring-1 ring-slate-200">
                <Image
                  src={course.instructorPhoto}
                  alt={`${course.instructorName}, instructor for ${course.title}`}
                  fill
                  loading="lazy"
                  unoptimized={unoptimizedInstructorPhoto}
                  referrerPolicy={
                    unoptimizedInstructorPhoto ? "no-referrer" : undefined
                  }
                  sizes="20px"
                  className="object-cover object-top"
                />
              </span>
            ) : (
              <User2 className="h-3.5 w-3.5 text-blue-600" />
            )}
            {course.instructorName}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-slate-400" />
            {course.duration}
          </span>
        </div>

        {/* Footer */}
        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
              Tuition
            </p>
            <p
              className={
                isFree
                  ? "text-base font-bold text-emerald-700"
                  : "text-base font-bold text-slate-900"
              }
            >
              {formatPrice(course.price, currencySymbol)}
            </p>
          </div>

          <Link
            href={`/courses/${course.slug}`}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 text-xs font-semibold text-white transition hover:bg-blue-700"
          >
            View Details
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}

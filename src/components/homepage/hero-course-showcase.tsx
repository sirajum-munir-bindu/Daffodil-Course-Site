"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Clock,
  Layers,
  User2,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { shouldSkipImageOptimization } from "@/lib/image-hosts";
import { formatPrice } from "@/lib/utils";
import type { CourseCardData, HomeStats } from "@/types";

interface HeroCourseShowcaseProps {
  courses: CourseCardData[];
  stats: HomeStats;
  currencySymbol?: string;
}

const AUTO_ADVANCE_MS = 5500;

export function HeroCourseShowcase({
  courses,
  stats,
  currencySymbol = "৳",
}: HeroCourseShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const count = courses.length;
  const safeIndex = count > 0 ? activeIndex % count : 0;
  const activeCourse = count > 0 ? courses[safeIndex] : null;

  const goNext = useCallback(() => {
    if (count <= 1) return;
    setActiveIndex((prev) => (prev + 1) % count);
  }, [count]);

  const goPrev = useCallback(() => {
    if (count <= 1) return;
    setActiveIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  useEffect(() => {
    if (count <= 1 || isPaused) return;
    const timer = window.setInterval(goNext, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [count, isPaused, goNext]);

  if (!activeCourse) {
    return (
      <div className="relative mx-auto max-w-md rounded-3xl border border-dashed border-slate-300 bg-white/90 p-8 text-center shadow-sm lg:max-w-none">
        <p className="text-lg font-bold text-slate-900">Featured Courses Coming Soon</p>
        <p className="mt-2 text-sm text-slate-600">
          {stats.totalCourses} active courses across {stats.totalCategories} skill categories.
        </p>
        <Link
          href="/courses"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-700 to-sky-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
        >
          Browse Catalog
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  const isFree = activeCourse.price !== null && activeCourse.price <= 0;
  const thumbnailSrc = activeCourse.thumbnail?.trim() || "";
  const unoptimizedThumbnail = shouldSkipImageOptimization(thumbnailSrc);
  const unoptimizedInstructorPhoto = shouldSkipImageOptimization(
    activeCourse.instructorPhoto
  );

  return (
    <div
      className="relative mx-auto max-w-[460px] sm:px-4 lg:max-w-none lg:px-3"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      {/* Main Showcase Card */}
      <div className="relative">
        {/* Subtle stacked background card for depth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 -bottom-3 top-3 hidden rounded-3xl border border-blue-100/80 bg-gradient-to-br from-blue-50/90 via-white to-sky-50/90 shadow-lg sm:block"
        />

        <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-[0_28px_70px_-24px_rgba(15,23,42,0.22)]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeCourse.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Thumbnail section */}
              <div className="relative h-[200px] w-full overflow-hidden bg-slate-950 sm:h-[260px]">
                <Link
                  href={`/courses/${activeCourse.slug}`}
                  className="group block h-full w-full"
                  aria-label={`View ${activeCourse.title}`}
                >
                  {thumbnailSrc ? (
                    <Image
                      src={thumbnailSrc}
                      alt={activeCourse.title}
                      fill
                      unoptimized={unoptimizedThumbnail}
                      referrerPolicy={
                        unoptimizedThumbnail ? "no-referrer" : undefined
                      }
                      priority={safeIndex === 0}
                      fetchPriority={safeIndex === 0 ? "high" : undefined}
                      sizes="(max-width: 1024px) 100vw, 460px"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-900 via-blue-900 to-sky-700 px-6 text-center text-white">
                      <BookOpen className="h-10 w-10 text-sky-200" aria-hidden="true" />
                      <span className="line-clamp-1 text-xs font-semibold uppercase tracking-wider text-sky-100/90">
                        {activeCourse.category.name}
                      </span>
                    </div>
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-slate-950/20" />
                </Link>

                {/* Uppercase level pill (top-left) */}
                <div className="pointer-events-none absolute left-4 top-4">
                  <span className="inline-flex items-center rounded-full bg-white px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-slate-900 shadow-sm">
                    {activeCourse.level}
                  </span>
                </div>

                {/* Slide indicator pill (top-right) */}
                {count > 1 && (
                  <div className="pointer-events-none absolute right-4 top-4">
                    <span className="inline-flex items-center rounded-full bg-slate-950/65 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
                      {safeIndex + 1} / {count}
                    </span>
                  </div>
                )}

                {/* Instructor pill inside bottom-left of image */}
                <div className="pointer-events-none absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="inline-flex max-w-full items-center gap-2 rounded-full bg-slate-950/75 py-1 pl-1 pr-3 text-xs font-medium text-white backdrop-blur-xs">
                    {activeCourse.instructorPhoto ? (
                      <span className="relative h-6 w-6 shrink-0 overflow-hidden rounded-full ring-1 ring-white/40">
                        <Image
                          src={activeCourse.instructorPhoto}
                          alt={activeCourse.instructorName}
                          fill
                          unoptimized={unoptimizedInstructorPhoto}
                          referrerPolicy={
                            unoptimizedInstructorPhoto
                              ? "no-referrer"
                              : undefined
                          }
                          sizes="24px"
                          className="object-cover object-top"
                        />
                      </span>
                    ) : (
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/15">
                        <User2 className="h-3.5 w-3.5 text-sky-300" />
                      </span>
                    )}
                    <span className="truncate">{activeCourse.instructorName}</span>
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="relative p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                    {activeCourse.category.name}
                  </p>
                  <span className="h-1 w-1 rounded-full bg-slate-300" />
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    {activeCourse.courseType}
                  </p>
                </div>

                <h2 className="mt-2 line-clamp-2 min-h-[3.25rem] text-xl font-extrabold leading-snug tracking-tight text-slate-950">
                  <Link
                    href={`/courses/${activeCourse.slug}`}
                    className="transition-colors hover:text-blue-700"
                  >
                    {activeCourse.title}
                  </Link>
                </h2>

                <div className="mt-3.5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-slate-400" />
                    {activeCourse.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Layers className="h-4 w-4 text-slate-400" />
                    {activeCourse.language}
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 sm:flex-nowrap sm:gap-4 sm:pt-5">
                  <div>
                    <p
                      className={
                        isFree
                          ? "text-xl font-extrabold tracking-tight text-emerald-700 sm:text-2xl"
                          : "text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl"
                      }
                    >
                      {formatPrice(activeCourse.price, currencySymbol)}
                    </p>
                    <p className="text-[11px] font-medium text-slate-500">
                      {isFree ? "Open access program" : "Full course tuition"}
                    </p>
                  </div>

                  <Link
                    href={`/courses/${activeCourse.slug}`}
                    className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-700 to-sky-500 px-4 text-xs font-bold text-white shadow-[0_10px_24px_-8px_rgba(29,78,216,0.65)] transition hover:brightness-105 active:scale-[0.98] sm:h-11 sm:px-6 sm:text-sm"
                  >
                    View course
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Carousel controls + quick catalog link */}
      <div className="relative z-10 mt-7 flex items-center justify-between gap-3 px-1">
        {count > 1 ? (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous featured course"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-xs transition hover:border-blue-300 hover:text-blue-700"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-1.5 px-1" role="tablist" aria-label="Featured courses">
              {courses.map((course, idx) => {
                const isActive = idx === safeIndex;
                return (
                  <button
                    key={course.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Show ${course.title}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      isActive
                        ? "w-6 bg-blue-700"
                        : "w-2 bg-slate-300 hover:bg-slate-400"
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next featured course"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-xs transition hover:border-blue-300 hover:text-blue-700"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <div />
        )}

        <Link
          href="/courses"
          className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 transition hover:text-blue-800"
        >
          All {stats.totalCourses} courses
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}

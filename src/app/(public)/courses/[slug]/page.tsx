import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Download,
  Globe,
  Layers,
  MonitorPlay,
  User2,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CareerValueSections } from "@/components/courses/career-value-sections";
import { CourseCard } from "@/components/courses/course-card";
import { EnrollModalButton } from "@/components/courses/enroll-modal-button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { collectAllSeoKeywords } from "@/lib/career-framework";
import { shouldSkipImageOptimization } from "@/lib/image-hosts";
import { getCourseBySlug, getRelatedCourses } from "@/lib/queries/courses";
import { getSiteSettings } from "@/lib/queries/settings";
import { formatPrice, getAbsoluteUrl, getSiteUrl, safeExternalUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);
  if (!course) {
    return { title: "Course Not Found" };
  }
  const canonicalUrl = getAbsoluteUrl(`/courses/${course.slug}`);
  const seo = course.careerFramework?.seo;
  const metaTitle = seo?.seoMetaTitle?.trim() || course.title;
  const hasBrandSuffix = /\|\s*skill\s*jobs\s*$/i.test(metaTitle);
  const fullSocialTitle = hasBrandSuffix ? metaTitle : `${metaTitle} | Skill Jobs`;
  const metaDescription = seo?.seoMetaDescription?.trim() || course.shortDescription;
  const keywords = collectAllSeoKeywords(seo);
  const thumbnailSrc = course.thumbnail?.trim() || "";

  return {
    title: hasBrandSuffix ? { absolute: metaTitle } : metaTitle,
    description: metaDescription,
    ...(keywords.length > 0 ? { keywords } : {}),
    alternates: { canonical: canonicalUrl },
    openGraph: {
      type: "article",
      title: fullSocialTitle,
      description: metaDescription,
      url: canonicalUrl,
      ...(thumbnailSrc ? { images: [{ url: thumbnailSrc, alt: course.title }] } : {}),
    },
    twitter: {
      card: thumbnailSrc ? "summary_large_image" : "summary",
      title: fullSocialTitle,
      description: metaDescription,
      ...(thumbnailSrc ? { images: [thumbnailSrc] } : {}),
    },
  };
}

export default async function CourseDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const [course, settings] = await Promise.all([
    getCourseBySlug(slug),
    getSiteSettings(),
  ]);

  if (!course) {
    notFound();
  }

  const relatedCourses = await getRelatedCourses(course.category.id, course.id, 3);
  const enrollmentHref = safeExternalUrl(course.enrollmentUrl);
  const isFree = course.price !== null && course.price <= 0;
  const thumbnailSrc = course.thumbnail?.trim() || "";
  const unoptimizedThumbnail = shouldSkipImageOptimization(thumbnailSrc);
  const unoptimizedInstructorPhoto = shouldSkipImageOptimization(
    course.instructorPhoto
  );
  const seoKeywords = collectAllSeoKeywords(course.careerFramework?.seo);

  const canonicalUrl = getAbsoluteUrl(`/courses/${course.slug}`);
  const siteUrl = getSiteUrl();
  const absoluteThumbnail = thumbnailSrc
    ? safeExternalUrl(thumbnailSrc)
      ? thumbnailSrc
      : getAbsoluteUrl(thumbnailSrc)
    : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        name: course.title,
        url: canonicalUrl,
        ...(absoluteThumbnail ? { image: absoluteThumbnail } : {}),
        description:
          course.careerFramework?.seo?.seoMetaDescription?.trim() ||
          course.shortDescription,
        ...(seoKeywords.length > 0 ? { keywords: seoKeywords.join(", ") } : {}),
        provider: {
          "@type": "Organization",
          name: settings.brandName,
          url: siteUrl,
          sameAs: siteUrl,
        },
        instructor: {
          "@type": "Person",
          name: course.instructorName,
          ...(course.instructorDesignation ? { jobTitle: course.instructorDesignation } : {}),
        },
        inLanguage: course.language,
        educationalLevel: course.level,
        courseMode: course.courseType,
        dateModified: course.updatedAt,
        about: course.category.name,
        ...(course.learningOutcomes.length > 0 ? { teaches: course.learningOutcomes } : {}),
        ...(course.curriculum.length > 0
          ? {
              syllabusSections: course.curriculum.map((mod) => ({
                "@type": "Syllabus",
                name: mod.title,
                description: mod.topics.join(", "),
              })),
            }
          : {}),
        ...(course.price !== null
          ? {
              offers: {
                "@type": "Offer",
                price: course.price,
                priceCurrency: "BDT",
                availability: "https://schema.org/InStock",
                url: enrollmentHref || canonicalUrl,
              },
            }
          : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Courses",
            item: getAbsoluteUrl("/courses"),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: course.category.name,
            item: getAbsoluteUrl(
              `/courses?category=${encodeURIComponent(course.category.slug)}`
            ),
          },
          {
            "@type": "ListItem",
            position: 4,
            name: course.title,
            item: canonicalUrl,
          },
        ],
      },
    ],
  };

  return (
    <div className="bg-slate-50/50 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero header */}
      <section className="border-b border-slate-200 bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-400 sm:text-sm"
          >
            <Link href="/" className="transition hover:text-white">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/courses" className="transition hover:text-white">
              Courses
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href={`/courses?category=${encodeURIComponent(course.category.slug)}`}
              className="transition hover:text-white"
            >
              {course.category.name}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="truncate text-slate-200" aria-current="page">
              {course.title}
            </span>
          </nav>

          <Link
            href="/courses"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 transition hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to All Courses
          </Link>

          <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2">
                <Link href={`/courses?category=${encodeURIComponent(course.category.slug)}`}>
                  <Badge className="bg-blue-600/20 text-blue-200 ring-1 ring-inset ring-blue-400/30 hover:bg-blue-600/30">
                    {course.category.name}
                  </Badge>
                </Link>
                <Badge className="bg-emerald-500/20 text-emerald-200 ring-1 ring-inset ring-emerald-400/30">
                  Enrollment Open
                </Badge>
              </div>

              <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.6rem] lg:leading-[1.14]">
                {course.title}
              </h1>

              <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-slate-300 sm:mt-4 sm:text-lg">
                {course.shortDescription}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2.5 text-xs text-slate-300 sm:mt-7 sm:gap-x-6 sm:gap-y-3 sm:text-sm">
                <span className="inline-flex items-center gap-2">
                  <User2 className="h-4 w-4 text-blue-400" />
                  Instructor:{" "}
                  <strong className="font-semibold text-white">{course.instructorName}</strong>
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock className="h-4 w-4 text-blue-400" />
                  {course.duration}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Layers className="h-4 w-4 text-blue-400" />
                  {course.level}
                </span>
                <span className="inline-flex items-center gap-2">
                  <MonitorPlay className="h-4 w-4 text-blue-400" />
                  {course.courseType}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Globe className="h-4 w-4 text-blue-400" />
                  {course.language}
                </span>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Button
                  asChild
                  className="bg-blue-600 text-white hover:bg-blue-500 shadow-sm"
                >
                  <a
                    href={`/api/courses/${encodeURIComponent(course.slug)}/curriculum`}
                    download={`${course.slug}-curriculum.pdf`}
                  >
                    <Download className="h-4 w-4" />
                    Curriculum
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Enrollment Sidebar */}
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 sm:pt-10 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Left main column */}
          <div className="order-2 space-y-6 sm:space-y-10 lg:order-1 lg:col-span-8">
            {/* Cover thumbnail */}
            {thumbnailSrc && (
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm">
                <Image
                  src={thumbnailSrc}
                  alt={`${course.title} — ${course.category.name} course poster at Skill Jobs`}
                  fill
                  unoptimized={unoptimizedThumbnail}
                  referrerPolicy={unoptimizedThumbnail ? "no-referrer" : undefined}
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover"
                />
              </div>
            )}

            {/* Learning Outcomes */}
            {course.learningOutcomes.length > 0 && (
              <section className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8">
                <h2 className="text-xl font-bold tracking-tight text-slate-900">
                  What You Will Learn
                </h2>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {course.learningOutcomes.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Full Course Description */}
            <section className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8">
              <h2 className="text-xl font-bold tracking-tight text-slate-900">
                Course Overview
              </h2>
              <div className="mt-4 space-y-4 whitespace-pre-line text-[15px] leading-relaxed text-slate-700">
                {course.description}
              </div>
            </section>

            {/* Curriculum */}
            {course.curriculum.length > 0 && (
              <section className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-xl font-bold tracking-tight text-slate-900">
                    Course Curriculum
                  </h2>
                  <span className="text-xs font-medium text-slate-500">
                    {course.curriculum.length}{" "}
                    {course.curriculum.length === 1 ? "module" : "modules"}
                  </span>
                </div>

                <Accordion
                  type="multiple"
                  defaultValue={[course.curriculum[0]?.title || "mod-0"]}
                  className="mt-5 space-y-3"
                >
                  {course.curriculum.map((mod, idx) => (
                    <AccordionItem key={idx} value={mod.title || `mod-${idx}`}>
                      <AccordionTrigger>
                        <span className="flex flex-col gap-0.5 text-left sm:flex-row sm:items-center sm:gap-3">
                          <span>{mod.title}</span>
                          {mod.duration && (
                            <span className="text-xs font-medium text-blue-700">
                              {mod.duration}
                            </span>
                          )}
                        </span>
                      </AccordionTrigger>
                      <AccordionContent>
                        <ul className="space-y-2">
                          {mod.topics.map((topic, tIdx) => (
                            <li
                              key={tIdx}
                              className="flex items-start gap-2.5 text-sm text-slate-600"
                            >
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                              <span>{topic}</span>
                            </li>
                          ))}
                        </ul>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </section>
            )}

            {/* Six Career Value Sections */}
            {course.careerFramework && (
              <CareerValueSections careerFramework={course.careerFramework} />
            )}

            {/* Instructor Bio */}
            <section className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                Course Instructor
              </p>
              <div className="mt-4 flex items-start gap-4">
                {course.instructorPhoto ? (
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-blue-100 bg-slate-100 shadow-xs sm:h-16 sm:w-16">
                    <Image
                      src={course.instructorPhoto}
                      alt={course.instructorName}
                      fill
                      unoptimized={unoptimizedInstructorPhoto}
                      referrerPolicy={
                        unoptimizedInstructorPhoto ? "no-referrer" : undefined
                      }
                      sizes="64px"
                      className="object-cover object-top"
                    />
                  </div>
                ) : (
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-blue-700 text-lg font-bold text-white">
                    {course.instructorName
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2)
                      .toUpperCase()}
                  </div>
                )}
                <div>
                  <h2 className="text-lg font-bold text-slate-900">{course.instructorName}</h2>
                  {course.instructorDesignation && (
                    <p className="mt-0.5 text-sm font-medium text-blue-700">
                      {course.instructorDesignation}
                    </p>
                  )}
                  {course.instructorBio && (
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {course.instructorBio}
                    </p>
                  )}
                </div>
              </div>
            </section>
          </div>

          {/* Right sticky enrollment card */}
          <aside className="order-1 lg:sticky lg:top-24 lg:order-2 lg:col-span-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_12px_36px_-18px_rgba(15,23,42,0.16)]">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Course Tuition
              </p>
              <p
                className={
                  isFree
                    ? "mt-1 text-3xl font-extrabold text-emerald-700"
                    : "mt-1 text-3xl font-extrabold text-slate-950"
                }
              >
                {formatPrice(course.price, settings.currencySymbol)}
              </p>

              <div className="mt-6 space-y-3">
                <EnrollModalButton
                  courseId={course.id}
                  courseTitle={course.title}
                  enrollmentUrl={enrollmentHref}
                />

                <Button asChild variant="outline" className="w-full">
                  <Link
                    href={`/contact?subject=${encodeURIComponent(
                      `Question about ${course.title}`
                    )}`}
                  >
                    Ask a Question
                  </Link>
                </Button>
              </div>

              <p className="mt-3 text-center text-xs text-slate-500">
                Submit your details and our admissions team will reach out with enrollment steps.
              </p>

              <dl className="mt-6 space-y-3.5 border-t border-slate-100 pt-5 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-slate-500">Category</dt>
                  <dd className="font-semibold text-slate-900 text-right">
                    {course.category.name}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-slate-500">Duration</dt>
                  <dd className="font-semibold text-slate-900">{course.duration}</dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-slate-500">Skill Level</dt>
                  <dd className="font-semibold text-slate-900">{course.level}</dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-slate-500">Format</dt>
                  <dd className="font-semibold text-slate-900">{course.courseType}</dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-slate-500">Language</dt>
                  <dd className="font-semibold text-slate-900">{course.language}</dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-slate-500">Status</dt>
                  <dd>
                    <Badge variant="success">Open</Badge>
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>

        {/* Related Courses */}
        {relatedCourses.length > 0 && (
          <section className="mt-20 border-t border-slate-200 pt-14">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                  Keep Exploring
                </p>
                <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
                  Related Courses in {course.category.name}
                </h2>
              </div>
              <Link
                href={`/courses?category=${encodeURIComponent(course.category.slug)}`}
                className="text-sm font-semibold text-blue-700 hover:text-blue-800"
              >
                View all
              </Link>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedCourses.map((rel) => (
                <CourseCard
                  key={rel.id}
                  course={rel}
                  currencySymbol={settings.currencySymbol}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

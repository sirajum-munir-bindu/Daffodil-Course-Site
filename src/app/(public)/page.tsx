import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Clock,
  FolderKanban,
  Layers,
  Target,
  Users2,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CategoryCard } from "@/components/courses/category-card";
import { CourseCard } from "@/components/courses/course-card";
import { HeroCourseShowcase } from "@/components/homepage/hero-course-showcase";
import { HeroSearchBar } from "@/components/homepage/hero-search-bar";
import { MotionReveal } from "@/components/shared/motion-reveal";
import { Button } from "@/components/ui/button";
import { getCategoriesWithPublishedCount } from "@/lib/queries/categories";
import { getFeaturedCourses, getHomeStats } from "@/lib/queries/courses";
import { getSiteSettings } from "@/lib/queries/settings";
import { getAbsoluteUrl, getSiteUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    absolute:
      "Skill Jobs Courses | Daffodil Industry & Engineering Training in Bangladesh",
  },
  description:
    "Discover practical, career-focused training courses from Skill Jobs, GIST & Daffodil International University (DIU) in Bangladesh: Automotive & EV, HVAC & MEP, Solar PV, Renewable Energy, EMS, EPC, CNC & CAD/CAM, Robotics, Lean Manufacturing, Quality Control, Procurement & Technical Sales.",
  alternates: { canonical: "/" },
};

const WHY_CHOOSE_ITEMS = [
  {
    icon: Target,
    title: "Industry-Relevant Learning",
    description:
      "Every curriculum is designed around current hiring requirements and tools used by automotive, EV, HVAC, renewable energy, manufacturing, and engineering teams.",
  },
  {
    icon: Layers,
    title: "Practical, Applied Skills",
    description:
      "Focus on real case studies, project workflows, and transferable competencies rather than passive theory.",
  },
  {
    icon: Users2,
    title: "Expert Instructors",
    description:
      "Learn from experienced practitioners, engineers, designers, and leaders actively working in their fields.",
  },
  {
    icon: Briefcase,
    title: "Career-Focused Training",
    description:
      "Build clarity on outcomes, target roles, and skill pathways before you take the next step into enrollment.",
  },
  {
    icon: Clock,
    title: "Flexible Learning Formats",
    description:
      "Discover online, hybrid, in-person, bootcamp, workshop, and self-paced programs suited to your schedule.",
  },
  {
    icon: Award,
    title: "Trusted Quality Standards",
    description:
      "Every published program outlines clear learning objectives, prerequisites, and curriculum structure upfront.",
  },
];

export default async function HomePage() {
  const [stats, featuredCourses, categories, settings] = await Promise.all([
    getHomeStats(),
    getFeaturedCourses(6),
    getCategoriesWithPublishedCount(),
    getSiteSettings(),
  ]);

  const siteUrl = getSiteUrl();
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "EducationalOrganization",
        "@id": `${siteUrl}/#organization`,
        name: settings.brandName,
        url: siteUrl,
        logo: getAbsoluteUrl("/images/skill-jobs-logo.webp"),
        email: settings.contactEmail,
        telephone: settings.contactPhone,
        areaServed: {
          "@type": "Country",
          name: "Bangladesh",
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: settings.address,
          addressCountry: "BD",
        },
        sameAs: ["https://www.linkedin.com/in/monwarul-islam-540b59452"],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: "Skill Jobs Courses",
        url: siteUrl,
        publisher: { "@id": `${siteUrl}/#organization` },
        inLanguage: ["en", "bn"],
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${siteUrl}/courses?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "WebPage",
        "@id": `${siteUrl}/#webpage`,
        url: siteUrl,
        name: "Skill Jobs Courses | Daffodil Industry & Engineering Training in Bangladesh",
        description:
          "Discover practical, career-focused training courses from Skill Jobs, GIST & Daffodil International University (DIU) in Bangladesh.",
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#organization` },
        inLanguage: "en",
      },
      ...(featuredCourses.length > 0
        ? [
            {
              "@type": "ItemList",
              name: "Featured Skill Jobs Courses",
              numberOfItems: featuredCourses.length,
              itemListElement: featuredCourses.map((course, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: course.title,
                url: getAbsoluteUrl(`/courses/${course.slug}`),
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200/70 bg-gradient-to-b from-slate-50 via-white to-white">
        <div className="pointer-events-none absolute inset-0 bg-subtle-grid opacity-70" />
        <div className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-blue-100/60 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-[280px] w-[280px] rounded-full bg-sky-100/50 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8">
          <div className="grid items-center gap-10 sm:gap-12 lg:grid-cols-12">
            {/* Left content */}
            <MotionReveal className="lg:col-span-7">
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
                Skill Jobs Courses
                <span className="mt-1 block text-blue-700">Be Skilled, Get Hired</span>
              </h1>

              <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-slate-600 sm:mt-5 sm:text-lg">
                Explore industry-focused courses designed to help you learn new skills, grow
                professionally, and prepare for the future of work.
              </p>

              <div className="mt-6 sm:mt-8">
                <HeroSearchBar />
              </div>

              <div className="mt-5 flex flex-col gap-3 sm:mt-6 sm:flex-row sm:flex-wrap sm:items-center">
                <Button asChild size="lg" className="w-full sm:w-auto">
                  <Link href="/courses">
                    Explore Courses
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
                  <Link href="/categories">Browse Categories</Link>
                </Button>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Transparent syllabus &amp; outcomes
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Direct official enrollment links
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Industry practitioner instructors
                </span>
              </div>
            </MotionReveal>

            {/* Right visual composition */}
            <MotionReveal delay={0.1} className="lg:col-span-5">
              <HeroCourseShowcase
                courses={featuredCourses}
                stats={stats}
                currencySymbol={settings.currencySymbol}
              />
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* Dynamic Database Statistics Section */}
      <section className="border-b border-slate-200/70 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-slate-50/60 p-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                <BookOpen className="h-6 w-6" />
              </div>
              <div>
                <p className="text-3xl font-extrabold tracking-tight text-slate-900">
                  {stats.totalCourses}
                </p>
                <p className="text-sm font-medium text-slate-600">Total Courses</p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-slate-50/60 p-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
                <FolderKanban className="h-6 w-6" />
              </div>
              <div>
                <p className="text-3xl font-extrabold tracking-tight text-slate-900">
                  {stats.totalCategories}
                </p>
                <p className="text-sm font-medium text-slate-600">Total Categories</p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-slate-50/60 p-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
                <Layers className="h-6 w-6" />
              </div>
              <div>
                <p className="text-3xl font-extrabold tracking-tight text-slate-900">
                  {stats.totalPrograms}
                </p>
                <p className="text-sm font-medium text-slate-600">Available Learning Programs</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
              Handpicked Programs
            </p>
            <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-slate-900">
              Featured Courses
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              High-impact programs highlighted by the Skill Jobs academic team to help you get
              started quickly.
            </p>
          </div>
          <Button asChild variant="outline" className="w-fit shrink-0">
            <Link href="/courses?featured=true">
              View All Featured
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        {featuredCourses.length > 0 ? (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredCourses.map((course, idx) => (
              <MotionReveal key={course.id} delay={idx * 0.04}>
                <CourseCard course={course} currencySymbol={settings.currencySymbol} />
              </MotionReveal>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-12 text-center">
            <BookOpen className="mx-auto h-10 w-10 text-slate-400" />
            <h3 className="mt-4 text-base font-semibold text-slate-900">
              No featured courses yet
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Publish courses and mark them as Featured from the admin dashboard to showcase them
              here.
            </p>
            <Button asChild className="mt-5" variant="outline">
              <Link href="/courses">Browse All Courses</Link>
            </Button>
          </div>
        )}
      </section>

      {/* Explore Categories */}
      <section className="border-y border-slate-200/70 bg-slate-50/70">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                Browse by Discipline
              </p>
              <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-slate-900">
                Explore Categories
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
                Navigate directly to the skill area aligned with your professional goals.
              </p>
            </div>
            <Button asChild variant="outline" className="w-fit shrink-0 bg-white">
              <Link href="/categories">
                All Categories
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          {categories.length > 0 ? (
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((cat, idx) => (
                <MotionReveal key={cat.id} delay={idx * 0.03}>
                  <CategoryCard category={cat} />
                </MotionReveal>
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-600">
              No categories found yet. Create categories in the admin portal to populate this
              section.
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Skill Jobs */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
            The Skill Jobs Advantage
          </p>
          <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Why Choose Skill Jobs?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            We help learners cut through noise with clear, outcome-driven training programs built
            for real careers.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <MotionReveal
                key={item.title}
                delay={idx * 0.03}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </MotionReveal>
            );
          })}
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-slate-950 px-6 py-14 text-center shadow-xl sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-blue-600/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 rounded-full bg-sky-500/20 blur-3xl" />

          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Ready to Build Your Future?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Find the right course and take the next step in your professional journey.
            </p>
            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Button
                asChild
                size="lg"
                className="w-full bg-blue-600 text-white hover:bg-blue-500 sm:w-auto"
              >
                <Link href="/courses">
                  Explore All Courses
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="w-full border-slate-700 bg-transparent text-white hover:bg-slate-800 hover:text-white sm:w-auto"
              >
                <Link href="/contact">Talk to Our Team</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

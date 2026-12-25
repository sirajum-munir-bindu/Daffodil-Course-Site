import { ArrowRight, Award, Compass, Target, Users2 } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getHomeStats } from "@/lib/queries/courses";
import { getAbsoluteUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Skill Jobs",
  description:
    "Learn about Skill Jobs — part of the Daffodil Group ecosystem connecting learners with hands-on industry and engineering programs across Bangladesh.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Skill Jobs | Daffodil Group",
    description:
      "Skill Jobs connects ambitious learners with practical, industry-aligned engineering training across Bangladesh.",
    url: getAbsoluteUrl("/about"),
  },
  twitter: {
    card: "summary_large_image",
    title: "About Skill Jobs | Daffodil Group",
    description:
      "Skill Jobs connects ambitious learners with practical, industry-aligned engineering training across Bangladesh.",
  },
};

const PILLARS = [
  {
    icon: Target,
    title: "Career-First Design",
    text: "Every program starts with the roles, workflows, and measurable competencies employers actively hire for.",
  },
  {
    icon: Compass,
    title: "Clarity Before Commitment",
    text: "We believe learners deserve transparent syllabi, clear prerequisites, realistic durations, and honest pricing before enrolling.",
  },
  {
    icon: Users2,
    title: "Practitioner-Led Teaching",
    text: "Courses are guided by working professionals who bring real-world architecture, design, and business judgment into the classroom.",
  },
  {
    icon: Award,
    title: "Continuous Improvement",
    text: "Our catalog evolves continuously with emerging technologies and shifting workforce demands.",
  },
];

export default async function AboutPage() {
  const stats = await getHomeStats();

  return (
    <div className="pb-20">
      <section className="border-b border-slate-200 bg-gradient-to-b from-slate-50 to-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
            About Skill Jobs
          </p>
          <h1 className="mt-2 max-w-3xl text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
            Connecting ambition with practical, industry-ready skills.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Skill Jobs is a professional EdTech platform built to help students, graduates, and
            working professionals discover high-impact courses across technology, design, data,
            marketing, and leadership.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <p className="text-3xl font-extrabold text-blue-700">{stats.totalCourses}</p>
              <p className="mt-1 text-sm font-medium text-slate-600">Published Courses</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <p className="text-3xl font-extrabold text-blue-700">{stats.totalCategories}</p>
              <p className="mt-1 text-sm font-medium text-slate-600">Specialized Categories</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <p className="text-3xl font-extrabold text-blue-700">{stats.totalPrograms}</p>
              <p className="mt-1 text-sm font-medium text-slate-600">Learning Formats</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Our Guiding Principles
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
            We organize our entire course showcase around clarity, relevance, and learner trust.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200/90 bg-white p-7 shadow-xs"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.text}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl bg-slate-950 p-8 text-white sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="text-2xl font-bold">Explore our current programs</h2>
            <p className="mt-1.5 text-sm text-slate-300">
              Browse detailed syllabi, instructors, and enrollment links in the catalog.
            </p>
          </div>
          <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-500 shrink-0">
            <Link href="/courses">
              Explore Courses
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and Conditions for using the Skill Jobs Course Showcase Platform.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">Legal</p>
      <h1 className="mt-1.5 text-3xl font-extrabold tracking-tight text-slate-950">
        Terms &amp; Conditions
      </h1>
      <p className="mt-2 text-sm text-slate-500">Last updated: December 2026</p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
        <section>
          <h2 className="text-lg font-bold text-slate-900">1. Platform Purpose</h2>
          <p className="mt-2">
            The Skill Jobs Course Showcase Platform presents information about training programs,
            curricula, instructors, formats, and enrollment pathways. It is provided for course
            discovery and informational purposes.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900">2. Course Details &amp; Availability</h2>
          <p className="mt-2">
            We strive to keep all course descriptions, durations, pricing, and schedules accurate
            and up to date. However, Skill Jobs reserves the right to modify program details,
            instructors, fees, or availability at any time prior to confirmed enrollment.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900">3. Intellectual Property</h2>
          <p className="mt-2">
            All course titles, descriptions, branding, graphics, and layout elements displayed on
            this platform belong to Skill Jobs or their respective contributors and may not be
            reproduced commercially without permission.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900">4. External Links</h2>
          <p className="mt-2">
            Course enrollment buttons may redirect to official external registration portals. Skill
            Jobs is not responsible for temporary downtime or separate terms on third-party
            services.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900">5. Changes to These Terms</h2>
          <p className="mt-2">
            We may update these Terms &amp; Conditions periodically. Continued use of the platform
            constitutes acceptance of the revised terms.
          </p>
        </section>
      </div>
    </div>
  );
}

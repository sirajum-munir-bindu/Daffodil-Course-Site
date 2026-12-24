import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy describing how Skill Jobs handles visitor and inquiry information.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">Legal</p>
      <h1 className="mt-1.5 text-3xl font-extrabold tracking-tight text-slate-950">
        Privacy Policy
      </h1>
      <p className="mt-2 text-sm text-slate-500">Last updated: December 2026</p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
        <section>
          <h2 className="text-lg font-bold text-slate-900">1. Information We Collect</h2>
          <p className="mt-2">
            Skill Jobs operates primarily as a public course discovery and showcase platform. When
            you submit a contact inquiry, we collect the details you voluntarily provide—such as
            your name, email address, phone number, subject, and message—solely to respond to your
            request.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900">2. How We Use Information</h2>
          <p className="mt-2">
            Submitted inquiries are used to answer course questions, share cohort schedules or
            enrollment links, and improve our educational catalog. We do not sell or rent your
            personal information to third parties.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900">3. External Registration Links</h2>
          <p className="mt-2">
            Certain courses link to external official enrollment or registration pages. Once you
            navigate to an external site, its own privacy practices and terms govern the
            information you submit there.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900">4. Cookies &amp; Security</h2>
          <p className="mt-2">
            Public browsing does not require user accounts or tracking cookies. HTTP-only secure
            session cookies are used exclusively to authenticate authorized Skill Jobs
            administrators.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900">5. Contact</h2>
          <p className="mt-2">
            If you have questions about this Privacy Policy or wish to request deletion of a
            submitted inquiry, please reach out through our Contact page.
          </p>
        </section>
      </div>
    </div>
  );
}

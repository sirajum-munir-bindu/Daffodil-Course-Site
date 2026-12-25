import { Clock, Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import { ContactForm } from "@/components/shared/contact-form";
import { getSiteSettings } from "@/lib/queries/settings";
import { getAbsoluteUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with the Skill Jobs team for course inquiries, cohort schedules, industrial training, or corporate programs in Bangladesh.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Skill Jobs",
    description:
      "Reach Skill Jobs for course inquiries, upcoming batches, and industry program details.",
    url: getAbsoluteUrl("/contact"),
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Skill Jobs",
    description:
      "Reach Skill Jobs for course inquiries, upcoming batches, and industry program details.",
  },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const defaultSubject = typeof sp.subject === "string" ? sp.subject : "";
  const settings = await getSiteSettings();

  return (
    <div className="bg-slate-50/60 pb-20">
      <section className="border-b border-slate-200/80 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
            Get In Touch
          </p>
          <h1 className="mt-1.5 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Contact Skill Jobs
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm text-slate-600 sm:text-base">
            Have a question about a specific course, upcoming batch, or registration link? Send us
            a message and our admissions team will respond promptly.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <h2 className="text-lg font-bold text-slate-900">Contact Information</h2>
              <p className="mt-1 text-sm text-slate-600">
                Reach us through any of the channels below.
              </p>

              <ul className="mt-6 space-y-5 text-sm">
                <li className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-semibold text-slate-900">Email</p>
                    <a
                      href={`mailto:${settings.contactEmail}`}
                      className="text-slate-600 hover:text-blue-700"
                    >
                      {settings.contactEmail}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-semibold text-slate-900">Phone</p>
                    <a
                      href={`tel:${settings.contactPhone.replace(/[^\d+]/g, "")}`}
                      className="text-slate-600 hover:text-blue-700"
                    >
                      {settings.contactPhone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-semibold text-slate-900">Office Address</p>
                    <p className="text-slate-600">{settings.address}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                    <Clock className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-semibold text-slate-900">Office Hours</p>
                    <p className="text-slate-600">{settings.officeHours}</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
              <h2 className="text-lg font-bold text-slate-900">Send an Inquiry</h2>
              <p className="mt-1 mb-6 text-sm text-slate-600">
                Complete the form below and we will follow up with the relevant details.
              </p>
              <ContactForm defaultSubject={defaultSubject} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

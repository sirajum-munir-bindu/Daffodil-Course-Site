import { Mail, MapPin, Phone, User2 } from "lucide-react";
import Link from "next/link";
import { BrandLogo } from "@/components/layout/brand-logo";
import type { CategoryWithCount, SiteSettings } from "@/types";

interface FooterProps {
  settings: SiteSettings;
  categories: CategoryWithCount[];
}

export function Footer({ settings, categories }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-3">
            <Link href="/" className="inline-block">
              <BrandLogo inverted priority={false} />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {settings.description}
            </p>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-slate-400 transition hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/courses" className="text-slate-400 transition hover:text-white">
                  All Courses
                </Link>
              </li>
              <li>
                <Link href="/catalog" className="text-slate-400 transition hover:text-white">
                  Course Directory
                </Link>
              </li>
              <li>
                <Link href="/categories" className="text-slate-400 transition hover:text-white">
                  Categories
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-slate-400 transition hover:text-white">
                  About Skill Jobs
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-400 transition hover:text-white">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white">Course Categories</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {categories.length > 0 ? (
                categories.slice(0, 6).map((cat) => (
                  <li key={cat.id}>
                    <Link
                      href={`/courses?category=${encodeURIComponent(cat.slug)}`}
                      className="text-slate-400 transition hover:text-white"
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))
              ) : (
                <li>
                  <Link href="/categories" className="text-slate-400 transition hover:text-white">
                    Browse all categories
                  </Link>
                </li>
              )}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4">
            <h3 className="text-sm font-semibold text-white">Contact</h3>
            <div className="mt-4 space-y-3 text-sm text-slate-400">
              <div className="flex items-start gap-2.5">
                <User2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                <div className="space-y-1 leading-snug">
                  <p className="font-semibold text-white">Monwarul Islam Rebel</p>
                  <p className="text-xs leading-relaxed text-slate-400">
                    Head of Industrial Linkage, Industrial Innovation Center, Daffodil
                    International University
                  </p>
                  <p className="text-xs leading-relaxed text-slate-400">
                    Head of Business at DRC, Skilljobs, Daffodil Group
                  </p>
                  <p className="text-xs leading-relaxed text-slate-400">
                    Coordinator: Industry Programs, Daffodil Solar, EV, Battery &amp;
                    Recycling Industry
                  </p>
                </div>
              </div>

              <ul className="space-y-2.5 pt-1">
                <li className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                  <a
                    href="tel:01780362222"
                    className="transition hover:text-white"
                  >
                    01780362222
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                  <a
                    href="mailto:ril@daffodilvarsity.edu.bd"
                    className="break-all transition hover:text-white"
                  >
                    ril@daffodilvarsity.edu.bd
                  </a>
                </li>
                {settings.address && (
                  <li className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                    <span>{settings.address}</span>
                  </li>
                )}
                <li className="pt-1">
                  <a
                    href="https://www.linkedin.com/in/monwarul-islam-540b59452"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0A66C2]/15 px-3.5 py-2 text-xs font-semibold text-blue-200 ring-1 ring-inset ring-blue-400/30 transition hover:bg-[#0A66C2] hover:text-white hover:ring-[#0A66C2]"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0"
                    >
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                    </svg>
                    <span>Connect on LinkedIn</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-800/90 pt-6 text-center text-xs text-slate-500 sm:mt-12 sm:flex-row sm:pt-8 sm:text-left">
          <p>
            © {year} {settings.brandName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link href="/privacy-policy" className="transition hover:text-slate-300">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition hover:text-slate-300">
              Terms &amp; Conditions
            </Link>
            <Link href="/admin/login" className="transition hover:text-slate-300">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { ArrowLeft, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { LoginForm } from "@/components/admin/login-form";
import { BrandLogo } from "@/components/layout/brand-logo";

export const metadata: Metadata = {
  title: "Admin Sign In",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 py-12">
      <div className="pointer-events-none absolute inset-0 bg-subtle-grid opacity-60" />

      <div className="relative w-full max-w-md">
        <div className="mb-8 flex flex-col items-center text-center">
          <Link href="/">
            <BrandLogo />
          </Link>
          <p className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 ring-1 ring-inset ring-blue-700/15">
            <ShieldCheck className="h-3.5 w-3.5" />
            Authorized Admin Portal
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_12px_40px_-16px_rgba(15,23,42,0.12)] sm:p-8">
          <h1 className="text-xl font-bold tracking-tight text-slate-900">
            Sign in to manage catalog
          </h1>
          <p className="mt-1 mb-6 text-sm text-slate-600">
            Enter your administrator credentials to manage courses, categories, and site settings.
          </p>

          <Suspense fallback={<div className="h-44 animate-pulse rounded-xl bg-slate-100" />}>
            <LoginForm />
          </Suspense>
        </div>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Skill Jobs Website
          </Link>
        </div>
      </div>
    </div>
  );
}

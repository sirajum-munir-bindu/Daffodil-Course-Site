import { SettingsManager } from "@/components/admin/settings-manager";
import { getRecentInquiries, getSiteSettings } from "@/lib/queries/settings";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const [settings, inquiries] = await Promise.all([
    getSiteSettings(),
    getRecentInquiries(40),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
          Settings &amp; Inquiries
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Configure public site information and review contact messages from learners.
        </p>
      </div>
      <SettingsManager initialSettings={settings} initialInquiries={inquiries} />
    </div>
  );
}

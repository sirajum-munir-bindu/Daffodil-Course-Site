"use client";

import { Check, Loader2, Mail, Save, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { formatDate } from "@/lib/utils";
import type { SiteSettings } from "@/types";

interface InquiryItem {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export function SettingsManager({
  initialSettings,
  initialInquiries,
}: {
  initialSettings: SiteSettings;
  initialInquiries: InquiryItem[];
}) {
  const router = useRouter();
  const [settings, setSettings] = useState<SiteSettings>(initialSettings);
  const [inquiries, setInquiries] = useState<InquiryItem[]>(initialInquiries);
  const [saving, setSaving] = useState(false);

  async function handleSaveSettings(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to save settings.");
        return;
      }
      setSettings(data);
      toast.success("Site settings saved successfully.");
      router.refresh();
    } catch {
      toast.error("Network error while saving settings.");
    } finally {
      setSaving(false);
    }
  }

  async function toggleRead(item: InquiryItem) {
    try {
      const res = await fetch(`/api/admin/inquiries/${item.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isRead: !item.isRead }),
      });
      if (!res.ok) {
        toast.error("Failed to update inquiry.");
        return;
      }
      setInquiries((prev) =>
        prev.map((row) => (row.id === item.id ? { ...row, isRead: !item.isRead } : row))
      );
      router.refresh();
    } catch {
      toast.error("Network error.");
    }
  }

  async function deleteInquiry(id: string) {
    try {
      const res = await fetch(`/api/admin/inquiries/${id}`, { method: "DELETE" });
      if (!res.ok) {
        toast.error("Failed to delete inquiry.");
        return;
      }
      setInquiries((prev) => prev.filter((row) => row.id !== id));
      toast.success("Inquiry deleted.");
      router.refresh();
    } catch {
      toast.error("Network error.");
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Settings Form */}
      <form
        onSubmit={handleSaveSettings}
        className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-6"
      >
        <div>
          <h2 className="text-lg font-bold text-slate-900">Site Settings</h2>
          <p className="text-xs text-slate-500">
            Update brand details, contact information, currency symbol, and social links.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="set-brand">Brand Name</Label>
            <Input
              id="set-brand"
              value={settings.brandName}
              onChange={(e) => setSettings({ ...settings, brandName: e.target.value })}
              required
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="set-currency">Currency Symbol</Label>
            <Input
              id="set-currency"
              value={settings.currencySymbol}
              onChange={(e) => setSettings({ ...settings, currencySymbol: e.target.value })}
              required
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="set-tagline">Hero Tagline</Label>
          <Input
            id="set-tagline"
            value={settings.tagline}
            onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
            required
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="set-desc">Footer Company Description</Label>
          <Textarea
            id="set-desc"
            rows={3}
            value={settings.description}
            onChange={(e) => setSettings({ ...settings, description: e.target.value })}
            required
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="set-email">Contact Email</Label>
            <Input
              id="set-email"
              type="email"
              value={settings.contactEmail}
              onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
              required
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="set-phone">Contact Phone</Label>
            <Input
              id="set-phone"
              value={settings.contactPhone}
              onChange={(e) => setSettings({ ...settings, contactPhone: e.target.value })}
              required
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="set-address">Office Address</Label>
          <Input
            id="set-address"
            value={settings.address}
            onChange={(e) => setSettings({ ...settings, address: e.target.value })}
            required
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="set-hours">Office Hours</Label>
          <Input
            id="set-hours"
            value={settings.officeHours}
            onChange={(e) => setSettings({ ...settings, officeHours: e.target.value })}
            required
          />
        </div>

        <div className="border-t border-slate-100 pt-4 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Social Links
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {(["facebook", "linkedin", "youtube", "twitter"] as const).map((key) => (
              <div key={key} className="space-y-1">
                <Label htmlFor={`social-${key}`} className="capitalize text-xs">
                  {key}
                </Label>
                <Input
                  id={`social-${key}`}
                  type="url"
                  placeholder={`https://${key}.com/...`}
                  value={settings.socialLinks[key] || ""}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      socialLinks: { ...settings.socialLinks, [key]: e.target.value },
                    })
                  }
                />
              </div>
            ))}
          </div>
        </div>

        <Button type="submit" disabled={saving}>
          {saving ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save className="h-4 w-4" />
              Save Settings
            </>
          )}
        </Button>
      </form>

      {/* Contact Inquiries Inbox */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Contact Inquiries</h2>
            <p className="text-xs text-slate-500">
              Messages submitted from the public Contact page.
            </p>
          </div>
          <Badge variant="secondary">{inquiries.length}</Badge>
        </div>

        <div className="mt-5 space-y-3">
          {inquiries.map((inq) => (
            <div
              key={inq.id}
              className={`rounded-xl border p-4 transition ${
                inq.isRead ? "border-slate-200 bg-white" : "border-blue-200 bg-blue-50/40"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="truncate text-sm font-bold text-slate-900">{inq.subject}</h3>
                    {!inq.isRead && <Badge variant="default">New</Badge>}
                  </div>
                  <p className="mt-0.5 break-words text-xs text-slate-500">
                    {inq.name} · {inq.email}
                    {inq.phone ? ` · ${inq.phone}` : ""} · {formatDate(inq.createdAt)}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    title={inq.isRead ? "Mark unread" : "Mark read"}
                    onClick={() => toggleRead(inq)}
                  >
                    <Check className={`h-4 w-4 ${inq.isRead ? "text-emerald-600" : "text-slate-400"}`} />
                  </Button>
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    title="Delete inquiry"
                    onClick={() => deleteInquiry(inq.id)}
                  >
                    <Trash2 className="h-4 w-4 text-red-500" />
                  </Button>
                </div>
              </div>
              <p className="mt-2.5 whitespace-pre-line text-sm text-slate-700">{inq.message}</p>
            </div>
          ))}

          {inquiries.length === 0 && (
            <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 py-14 text-center">
              <Mail className="mx-auto h-8 w-8 text-slate-300" />
              <p className="mt-2 text-sm text-slate-500">No inquiries received yet.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

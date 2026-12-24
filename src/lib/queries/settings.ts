import { DEFAULT_SITE_SETTINGS } from "@/lib/constants";
import { prisma } from "@/lib/prisma";
import type { SiteSettings } from "@/types";

export const SITE_SETTINGS_KEY = "site_general";

export async function getSiteSettings(): Promise<SiteSettings> {
  try {
    const record = await prisma.siteSetting.findUnique({
      where: { key: SITE_SETTINGS_KEY },
    });
    if (!record || typeof record.value !== "object" || record.value === null) {
      return DEFAULT_SITE_SETTINGS;
    }
    const val = record.value as Partial<SiteSettings>;
    return {
      brandName: val.brandName || DEFAULT_SITE_SETTINGS.brandName,
      tagline: val.tagline || DEFAULT_SITE_SETTINGS.tagline,
      description: val.description || DEFAULT_SITE_SETTINGS.description,
      contactEmail: val.contactEmail || DEFAULT_SITE_SETTINGS.contactEmail,
      contactPhone: val.contactPhone || DEFAULT_SITE_SETTINGS.contactPhone,
      address: val.address || DEFAULT_SITE_SETTINGS.address,
      officeHours: val.officeHours || DEFAULT_SITE_SETTINGS.officeHours,
      currencySymbol: val.currencySymbol || DEFAULT_SITE_SETTINGS.currencySymbol,
      socialLinks: {
        ...DEFAULT_SITE_SETTINGS.socialLinks,
        ...(val.socialLinks || {}),
      },
    };
  } catch {
    return DEFAULT_SITE_SETTINGS;
  }
}

export async function getRecentInquiries(limit = 20) {
  try {
    const rows = await prisma.contactInquiry.findMany({
      orderBy: { createdAt: "desc" },
      take: limit,
    });
    return rows.map((row) => ({
      ...row,
      createdAt: row.createdAt.toISOString(),
    }));
  } catch {
    return [];
  }
}

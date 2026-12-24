import { z } from "zod";
import { safeExternalUrl } from "@/lib/utils";

export const contactInquirySchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(120),
  email: z.string().trim().toLowerCase().email("Please enter a valid email address"),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  subject: z.string().trim().min(3, "Subject must be at least 3 characters").max(160),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(4000),
});

const optionalUrl = z
  .string()
  .trim()
  .max(500)
  .optional()
  .or(z.literal(""))
  .refine((val) => !val || safeExternalUrl(val) !== null, {
    message: "URL must start with http:// or https://",
  });

export const siteSettingsSchema = z.object({
  brandName: z.string().trim().min(2).max(80),
  tagline: z.string().trim().min(4).max(160),
  description: z.string().trim().min(10).max(500),
  contactEmail: z.string().trim().email("Enter a valid email address"),
  contactPhone: z.string().trim().min(5).max(40),
  address: z.string().trim().min(5).max(300),
  officeHours: z.string().trim().min(3).max(120),
  currencySymbol: z.string().trim().min(1).max(8),
  socialLinks: z.object({
    facebook: optionalUrl,
    linkedin: optionalUrl,
    youtube: optionalUrl,
    twitter: optionalUrl,
  }),
});

export type ContactInquiryInput = z.infer<typeof contactInquirySchema>;
export type SiteSettingsInput = z.infer<typeof siteSettingsSchema>;

import type { SiteSettings } from "@/types";

export const COURSE_LEVELS = [
  "Beginner",
  "Intermediate",
  "Advanced",
  "All Levels",
] as const;

export const COURSE_TYPES = [
  "Online",
  "In-Person",
  "Hybrid",
  "Bootcamp",
  "Workshop",
  "Self-Paced",
] as const;

export const COURSE_LANGUAGES = [
  "English",
  "Bengali",
  "English & Bengali",
] as const;

export const PRICE_FILTERS = [
  { value: "all", label: "All Prices" },
  { value: "free", label: "Free" },
  { value: "paid", label: "Paid" },
  { value: "under-5000", label: "Under 5,000" },
  { value: "5000-15000", label: "5,000 – 15,000" },
  { value: "over-15000", label: "Over 15,000" },
] as const;

export const SORT_OPTIONS = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
  { value: "title-asc", label: "Title (A–Z)" },
  { value: "title-desc", label: "Title (Z–A)" },
] as const;

export const CATEGORY_ICON_OPTIONS = [
  "Code2",
  "Palette",
  "BarChart3",
  "Megaphone",
  "Briefcase",
  "Cpu",
  "ShieldCheck",
  "Cloud",
  "Globe",
  "Layers",
  "Smartphone",
  "Video",
  "Database",
  "BookOpen",
  "GraduationCap",
  "Lightbulb",
] as const;

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  brandName: "Skill Jobs",
  tagline: "Discover the Skills That Shape Your Future",
  description:
    "Skill Jobs connects ambitious learners with industry-focused training programs crafted to build practical skills, accelerate careers, and prepare talent for the modern workforce.",
  contactEmail: "ril@daffodilvarsity.edu.bd",
  contactPhone: "01780362222",
  address: "Daffodil Smart City",
  officeHours: "Saturday – Thursday, 9:00 AM – 6:00 PM",
  currencySymbol: "৳",
  socialLinks: {
    facebook: "https://facebook.com",
    linkedin: "https://linkedin.com",
    youtube: "https://youtube.com",
    twitter: "https://x.com",
  },
};

export const SESSION_COOKIE_NAME = "sj_admin_session";
export const SESSION_DURATION_SECONDS = 60 * 60 * 24 * 7; // 7 days

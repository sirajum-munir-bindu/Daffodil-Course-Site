import { z } from "zod";
import { safeExternalUrl } from "@/lib/utils";

export const careerSectionStatusSchema = z.enum([
  "not_started",
  "in_progress",
  "completed",
  "needs_review",
]);

export const careerSectionKeySchema = z.enum([
  "jobMarket",
  "skillsOutcomes",
  "daffodilEcosystem",
  "placementService",
  "globalMarketSkillGap",
  "higherStudies",
]);

export const careerSectionSourceSchema = z.object({
  label: z.string().trim().min(1, "Source name is required").max(200),
  url: z
    .string()
    .trim()
    .max(1000)
    .optional()
    .or(z.literal(""))
    .refine((val) => !val || safeExternalUrl(val) !== null, {
      message: "Source URL must start with http:// or https://",
    }),
  date: z.string().trim().max(80).optional().or(z.literal("")),
  note: z.string().trim().max(400).optional().or(z.literal("")),
});

export const careerSubSectionSchema = z.object({
  heading: z.string().trim().min(1).max(160),
  content: z.string().trim().max(5000).default(""),
  bullets: z.array(z.string().trim().max(400)).max(25).default([]),
});

export const careerSectionSchema = z.object({
  title: z.string().trim().max(220).default(""),
  summary: z.string().trim().max(1200).default(""),
  content: z.string().trim().max(10000).default(""),
  bullets: z.array(z.string().trim().max(400)).max(35).default([]),
  keywords: z.array(z.string().trim().max(120)).max(30).default([]),
  status: careerSectionStatusSchema.default("not_started"),
  subSections: z.array(careerSubSectionSchema).max(6).optional(),
  sources: z.array(careerSectionSourceSchema).max(20).optional(),
  needsVerification: z.boolean().optional().default(false),
  verificationNotes: z.string().trim().max(1000).optional().default(""),
  aiGenerated: z.boolean().optional().default(false),
  updatedAt: z.string().optional(),
});

export const courseSeoSchema = z.object({
  primaryKeyword: z.string().trim().max(160).default(""),
  secondaryKeywords: z.array(z.string().trim().max(120)).max(25).default([]),
  relatedKeywords: z.array(z.string().trim().max(120)).max(30).default([]),
  longTailKeywords: z.array(z.string().trim().max(180)).max(25).default([]),
  hashtags: z.array(z.string().trim().max(80)).max(30).default([]),
  seoMetaTitle: z.string().trim().max(160).default(""),
  seoMetaDescription: z.string().trim().max(400).default(""),
});

export const courseCareerFrameworkSchema = z.object({
  jobMarket: careerSectionSchema,
  skillsOutcomes: careerSectionSchema,
  daffodilEcosystem: careerSectionSchema,
  placementService: careerSectionSchema,
  globalMarketSkillGap: careerSectionSchema,
  higherStudies: careerSectionSchema,
  seo: courseSeoSchema,
});

export const careerFrameworkSectionUpdateSchema = z.object({
  sectionKey: careerSectionKeySchema,
  section: careerSectionSchema,
});

export const careerFrameworkSeoUpdateSchema = z.object({
  seo: courseSeoSchema,
});

export const aiGenerateRequestSchema = z.object({
  action: z.enum([
    "all_sections",
    "single_section",
    "regenerate_section",
    "seo_keywords",
    "hashtags",
    "meta",
  ]),
  sectionKey: careerSectionKeySchema.optional(),
  customInstruction: z.string().trim().max(600).optional(),
  courseContext: z.object({
    title: z.string().trim().min(2, "Enter a course title before using AI generation").max(200),
    shortDescription: z.string().trim().max(500).optional().default(""),
    description: z.string().trim().max(15000).optional().default(""),
    categoryName: z.string().trim().max(120).optional().default(""),
    duration: z.string().trim().max(80).optional().default(""),
    level: z.string().trim().max(60).optional().default(""),
    courseType: z.string().trim().max(60).optional().default(""),
    language: z.string().trim().max(60).optional().default(""),
    technologies: z.array(z.string().trim().max(120)).max(40).optional().default([]),
    learningOutcomes: z.array(z.string().trim().max(400)).max(30).optional().default([]),
    requirements: z.array(z.string().trim().max(400)).max(25).optional().default([]),
    targetAudience: z.array(z.string().trim().max(400)).max(25).optional().default([]),
    curriculum: z
      .array(
        z.object({
          title: z.string().trim().max(200),
          duration: z.string().trim().max(80).optional(),
          topics: z.array(z.string().trim().max(250)).max(30),
        })
      )
      .max(40)
      .optional()
      .default([]),
  }),
});

export type CareerSectionInput = z.infer<typeof careerSectionSchema>;
export type CourseCareerFrameworkInput = z.infer<typeof courseCareerFrameworkSchema>;
export type AiGenerateRequestInput = z.infer<typeof aiGenerateRequestSchema>;

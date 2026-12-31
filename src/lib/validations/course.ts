import { z } from "zod";
import { courseCareerFrameworkSchema } from "@/lib/validations/career-framework";
import { isValidImageUrl, safeExternalUrl } from "@/lib/utils";

export const curriculumModuleSchema = z.object({
  title: z.string().trim().min(2, "Module title is required").max(160),
  duration: z.string().trim().max(60).optional().or(z.literal("")),
  topics: z
    .array(z.string().trim().min(1).max(200))
    .min(1, "Add at least one topic per module"),
});

export const courseSchema = z.object({
  title: z.string().trim().min(3, "Title must be at least 3 characters").max(160),
  slug: z
    .string()
    .trim()
    .min(2, "Slug is required")
    .max(180)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must use lowercase letters, numbers, and hyphens"),
  shortDescription: z
    .string()
    .trim()
    .min(15, "Short description must be at least 15 characters")
    .max(280, "Short description must be under 280 characters"),
  description: z
    .string()
    .trim()
    .min(30, "Full description must be at least 30 characters")
    .max(15000),
  thumbnail: z
    .union([z.string(), z.null(), z.undefined()])
    .transform((val) => (typeof val === "string" ? val.trim() : ""))
    .refine((val) => val.length <= 1000, "Thumbnail URL must be under 1000 characters")
    .refine(
      (val) => !val || isValidImageUrl(val),
      "Thumbnail must be a valid HTTP(S) URL or relative path"
    ),
  categoryId: z.string().uuid("Please select a valid category"),
  instructorName: z.string().trim().min(2, "Instructor name is required").max(120),
  instructorDesignation: z.string().trim().max(160).optional().or(z.literal("")),
  instructorBio: z.string().trim().max(2000).optional().or(z.literal("")),
  instructorPhoto: z
    .string()
    .trim()
    .max(1000)
    .optional()
    .or(z.literal(""))
    .refine(
      (val) => !val || isValidImageUrl(val),
      "Instructor photo must be a valid HTTP(S) URL or relative path"
    ),
  duration: z.string().trim().min(2, "Duration is required").max(80),
  level: z.string().trim().min(2, "Level is required").max(60),
  courseType: z.string().trim().min(2, "Course type is required").max(60),
  price: z
    .union([z.number(), z.string(), z.null(), z.undefined()])
    .transform((val) => {
      if (val === null || val === undefined || val === "") return null;
      const parsed = typeof val === "number" ? val : Number(val);
      return Number.isFinite(parsed) ? parsed : NaN;
    })
    .refine((val) => val === null || (val >= 0 && val <= 10000000), {
      message: "Price must be a non-negative number",
    }),
  language: z.string().trim().min(2, "Language is required").max(60).default("English"),
  learningOutcomes: z
    .array(z.string().trim().min(2).max(300))
    .min(1, "Add at least one learning outcome")
    .max(30),
  requirements: z
    .array(z.string().trim().min(2).max(300))
    .max(25)
    .default([]),
  targetAudience: z
    .array(z.string().trim().min(2).max(300))
    .max(25)
    .default([]),
  curriculum: z.array(curriculumModuleSchema).max(40).optional().default([]),
  enrollmentUrl: z
    .string()
    .trim()
    .max(1000)
    .optional()
    .or(z.literal(""))
    .refine((val) => !val || safeExternalUrl(val) !== null, {
      message: "Enrollment URL must start with http:// or https://",
    }),
  isFeatured: z.boolean().default(false),
  isPublished: z.boolean().default(false),
  careerFramework: courseCareerFrameworkSchema.optional(),
});

export const coursePatchSchema = courseSchema.partial();

export type CourseInput = z.infer<typeof courseSchema>;
export type CoursePatchInput = z.infer<typeof coursePatchSchema>;

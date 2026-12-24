import { z } from "zod";
import { isValidImageUrl } from "@/lib/utils";

export const categorySchema = z.object({
  name: z.string().trim().min(2, "Category name must be at least 2 characters").max(100),
  slug: z
    .string()
    .trim()
    .min(2, "Slug is required")
    .max(120)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must use lowercase letters, numbers, and hyphens"),
  description: z.string().trim().max(400).optional().or(z.literal("")),
  icon: z.string().trim().max(60).optional().or(z.literal("")),
  image: z
    .string()
    .trim()
    .max(1000)
    .optional()
    .or(z.literal(""))
    .refine((val) => !val || isValidImageUrl(val), {
      message: "Image must be a valid HTTP(S) URL or relative path",
    }),
});

export const categoryPatchSchema = categorySchema.partial();

export type CategoryInput = z.infer<typeof categorySchema>;
export type CategoryPatchInput = z.infer<typeof categoryPatchSchema>;

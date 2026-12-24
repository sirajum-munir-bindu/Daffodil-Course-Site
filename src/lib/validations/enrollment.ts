import { z } from "zod";

export const courseEnrollmentSchema = z.object({
  courseId: z.string().trim().min(1, "Course reference is required"),
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name")
    .max(120, "Name must be under 120 characters"),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Please enter a valid email address")
    .max(160),
  phone: z
    .string()
    .trim()
    .min(6, "Please enter a valid phone number")
    .max(40, "Phone number is too long")
    .regex(/^[+()\d\s-]+$/, "Phone number contains invalid characters"),
});

export type CourseEnrollmentInput = z.infer<typeof courseEnrollmentSchema>;

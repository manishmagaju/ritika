import { z } from "zod";
export const contactSchema = z.object({
  name: z.string().trim().min(2).max(120), email: z.string().trim().email().max(200),
  phone: z.string().trim().max(40).optional().or(z.literal("")), topic: z.string().trim().max(80).optional(),
  message: z.string().trim().min(10).max(4000), website: z.string().max(0).optional(),
});
export const bookingSchema = z.object({
  service: z.enum(["english-consultation", "ielts-assessment", "mentorship", "education-guidance"]),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), time: z.string().regex(/^\d{2}:\d{2}$/),
  name: z.string().trim().min(2).max(120), email: z.string().trim().email().max(200),
  phone: z.string().trim().max(40).optional().or(z.literal("")), message: z.string().trim().max(2000).optional(),
});
export const registerSchema = z.object({
  name: z.string().trim().min(2).max(120), email: z.string().trim().email().max(200),
  password: z.string().min(10, "Use at least 10 characters").max(100),
  learningPath: z.enum(["general", "spoken", "grammar", "ielts"]).default("general"),
});
export const loginSchema = z.object({ email: z.string().trim().email(), password: z.string().min(1).max(100) });

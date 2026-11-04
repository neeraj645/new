import { z } from "zod";

export const createFaqSchema = z.object({
  question: z
    .string({ required_error: "Question is required" })
    .trim()
    .min(2, "Question must be at least 2 characters")
    .max(500, "Question cannot exceed 500 characters"),
  answer: z
    .string({ required_error: "Answer is required" })
    .trim()
    .min(2, "Answer must be at least 2 characters"),
  status: z.boolean().optional().default(true),
});

export const updateFaqSchema = z.object({
  question: z
    .string()
    .trim()
    .min(2, "Question must be at least 2 characters")
    .max(500, "Question cannot exceed 500 characters")
    .optional(),
  answer: z
    .string()
    .trim()
    .min(2, "Answer must be at least 2 characters")
    .optional(),
  status: z.boolean().optional(),
});

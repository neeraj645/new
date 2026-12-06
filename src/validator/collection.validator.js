import { z } from "zod";

export const createCollectionSchema = z.object({
  name: z
    .string({ required_error: "Name is required" })
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(200, "Name cannot exceed 200 characters"),
  description: z.string().trim().optional(),
  image: z.string().trim().optional(),
  status: z.boolean().optional().default(true),
});

export const updateCollectionSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(200, "Name cannot exceed 200 characters")
    .optional(),
  description: z.string().trim().optional(),
  image: z.string().trim().optional(),
  status: z.boolean().optional(),
});

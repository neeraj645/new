import { z } from "zod";

const reviewSchema = z.object({
  average: z.number().min(0).max(5).default(0),
  count: z.number().int().min(0).default(0),
});

const priceSchema = z.object({
  actual: z.number().positive(),
  offer: z.number().positive().optional(),
});

const sizeSchema = z.object({
  size: z.string().trim().min(1).max(20),
  stock: z.number().int().min(0),
});

export const createProductSchema = z.object({
  name: z
    .string({ required_error: "Name is required" })
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(200, "Name cannot exceed 200 characters"),
  description: z.string().trim().optional(),
  thumbnail: z.string().trim().optional().default(""),
  images: z.array(z.string().trim()).optional().default([]),
  review: reviewSchema.optional().default({ average: 0, count: 0 }),
  price: priceSchema,
  sizes: z.array(sizeSchema).optional().default([]),
  details: z.record(z.string(), z.unknown()).optional().default({}),
  collectionId: z.string().uuid("Invalid collection ID"),
  fabricId: z.string().uuid("Invalid fabric ID"),
  status: z.boolean().optional().default(true),
});

export const updateProductSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(200, "Name cannot exceed 200 characters")
    .optional(),
  description: z.string().trim().nullable().optional(),
  thumbnail: z.string().trim().optional(),
  images: z.array(z.string().trim()).optional(),
  review: reviewSchema.optional(),
  price: priceSchema.optional(),
  sizes: z.array(sizeSchema).optional(),
  details: z.record(z.string(), z.unknown()).optional(),
  collectionId: z.string().uuid("Invalid collection ID").optional(),
  fabricId: z.string().uuid("Invalid fabric ID").optional(),
  status: z.boolean().optional(),
});

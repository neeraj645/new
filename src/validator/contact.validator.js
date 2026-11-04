import { z } from "zod";

export const createContactSchema = z
  .object({
    name: z
      .string({ required_error: "Name is required" })
      .trim()
      .min(2, "Name must be at least 2 characters")
      .max(100, "Name cannot exceed 100 characters"),
    email: z
      .string({ required_error: "Email is required" })
      .trim()
      .email("Invalid email address"),
    type: z.string().trim().optional(),
    message: z.string().trim().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.type) {
      const upperType = data.type.toUpperCase();
      if (["FULL", "MESSAGE", "DETAILED", "INQUIRY"].includes(upperType)) {
        if (!data.message || data.message.trim().length === 0) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Message is required when type is FULL or MESSAGE",
            path: ["message"],
          });
        }
      }
    }
  });

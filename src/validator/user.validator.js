import { z } from "zod";

export const updateUserProfileSchema = z
  .object({
    name: z.string().min(2).max(100).optional(),
    email: z.string().email().optional(),
    phone: z.string().min(10).max(15).nullable().optional(),
    password: z.string().min(6).max(100).optional(),
    currentPassword: z.string().min(6).max(100).optional(),
  })
  .refine(
    (data) => Object.keys(data).some((key) => key !== "currentPassword"),
    {
      message: "Provide at least one profile field to update",
    }
  )
  .refine(
    (data) => data.password === undefined || data.currentPassword !== undefined,
    {
      message: "Current password is required to change password",
      path: ["currentPassword"],
    }
  )
  .refine(
    (data) => data.currentPassword === undefined || data.password !== undefined,
    {
      message: "Current password is only accepted when changing password",
      path: ["currentPassword"],
    }
  );

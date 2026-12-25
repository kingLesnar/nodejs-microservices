import { z } from "zod/v3";

export const registerSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().min(1, "Valid is required"),
  password: z.string().min(1, "password is required"),
});

export const loginSchema = z.object({
  email: z.string().min(1, "Valid is required"),
  password: z.string().min(1, "password is required"),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;

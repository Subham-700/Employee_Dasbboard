import { z } from "zod";

export const registerSchema = z.object({
  body: z.object({
    name: z
      .string()
      .trim()
      .min(2, "Name must contain at least 2 characters")
      .max(50, "Name cannot exceed 50 characters"),

    email: z
      .string()
      .trim()
      .email("Please provide a valid email"),

    password: z
      .string()
      .min(6, "Password must contain at least 6 characters")
      .max(100, "Password cannot exceed 100 characters"),
  }),

  params: z.object({}),
  query: z.object({}),
});

export const loginSchema = z.object({
  body: z.object({
    email: z
      .string()
      .trim()
      .email("Please provide a valid email"),

    password: z
      .string()
      .min(1, "Password is required"),
  }),

  params: z.object({}),
  query: z.object({}),
});
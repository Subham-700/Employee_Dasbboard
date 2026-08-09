import { z } from "zod";

export const createEmployeeSchema = z.object({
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

export const updateEmployeeSchema = z.object({
  body: z
    .object({
      name: z
        .string()
        .trim()
        .min(2, "Name must contain at least 2 characters")
        .max(50, "Name cannot exceed 50 characters")
        .optional(),

      email: z
        .string()
        .trim()
        .email("Please provide a valid email")
        .optional(),

      password: z
        .string()
        .min(6, "Password must contain at least 6 characters")
        .max(100, "Password cannot exceed 100 characters")
        .optional(),
    })
    .refine(
      (data) =>
        data.name !== undefined ||
        data.email !== undefined ||
        data.password !== undefined,
      {
        message: "At least one field is required",
      }
    ),

  params: z.object({
    id: z.string().min(1, "Employee ID is required"),
  }),

  query: z.object({}),
});

export const employeeIdSchema = z.object({
  body: z.object({}).optional(),

  params: z.object({
    id: z.string().min(1, "Employee ID is required"),
  }),

  query: z.object({}),
});
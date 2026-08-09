import { z } from "zod";

const objectIdSchema = z
  .string()
  .regex(/^[0-9a-fA-F]{24}$/, "Invalid employee ID");

export const createTaskSchema = z.object({
  body: z.object({
    title: z
      .string()
      .trim()
      .min(2, "Title must contain at least 2 characters")
      .max(100, "Title cannot exceed 100 characters"),

    description: z
      .string()
      .trim()
      .min(5, "Description must contain at least 5 characters")
      .max(1000, "Description cannot exceed 1000 characters"),

    assignedTo: objectIdSchema,

    dueDate: z
      .string()
      .datetime()
      .optional(),
  }),

  params: z.object({}),
  query: z.object({}),
});

export const updateTaskSchema = z.object({
  body: z
    .object({
      title: z
        .string()
        .trim()
        .min(2)
        .max(100)
        .optional(),

      description: z
        .string()
        .trim()
        .min(5)
        .max(1000)
        .optional(),

      assignedTo: objectIdSchema.optional(),

      dueDate: z
        .string()
        .datetime()
        .optional(),

      status: z
        .enum(["todo", "in-progress", "completed"])
        .optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: "At least one field is required",
    }),

  params: z.object({
    id: objectIdSchema,
  }),

  query: z.object({}),
});

export const taskIdSchema = z.object({
  body: z.object({}),

  params: z.object({
    id: objectIdSchema,
  }),

  query: z.object({}),
});

export const updateTaskStatusSchema = z.object({
  body: z.object({
    status: z.enum(["todo", "in-progress", "completed"]),
  }),

  params: z.object({
    id: objectIdSchema,
  }),

  query: z.object({}),
});

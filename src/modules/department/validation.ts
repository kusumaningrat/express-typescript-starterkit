import z from "zod";

export const createDepartmentSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .refine((val) => /[a-zA-Z]/.test(val), {
      message: "Name must be contain at least one letter",
    }),
  description: z.string().min(20, "Description must be at least 20 characters"),
});

export const updateDepartmentSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .refine((val) => /[a-zA-Z]/.test(val), {
      message: "Name must be contain at least one letter",
    }),
  description: z.string().optional(),
});

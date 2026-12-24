import { z } from "zod";

export const createBrandSchema = z.object({
    name: z.string().trim().min(2).max(150),

    website: z.string().url().optional(),

    industry: z.string().trim().min(2).max(100).optional(),

    description: z.string().trim().max(2000).optional()
}).strict();

export const updateBrandSchema = createBrandSchema
    .partial()
    .refine(data => Object.keys(data).length > 0, {
        message: "At least one field is required"
    });
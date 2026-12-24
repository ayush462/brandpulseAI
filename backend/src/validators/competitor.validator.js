import { z } from "zod";

export const createCompetitorSchema = z.object({
    name: z.string().trim().min(2).max(150),

    website: z.string().url().optional(),

    description: z.string().trim().max(2000).optional()
}).strict();

export const updateCompetitorSchema =
    createCompetitorSchema
        .partial()
        .refine(data => Object.keys(data).length > 0, {
            message: "At least one field is required"
        });
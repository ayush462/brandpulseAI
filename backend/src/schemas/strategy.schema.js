import { z } from "zod";

export const strategySchema = z.object({

    summary: z.string(),

    seoStrategy: z.array(z.string()),

    socialMediaStrategy: z.array(
        z.object({
            platform: z.string(),
            recommendations: z.array(z.string())
        })
    ),

    contentIdeas: z.array(
        z.object({
            title: z.string(),
            format: z.string(),
            description: z.string()
        })
    ),

    competitorDifferentiation: z.array(z.string()),

    customerAcquisition: z.array(z.string()),

    brandVisibility: z.array(z.string()),

    actionPlan: z.array(
        z.object({
            week: z.number().int().min(1).max(4),
            objective: z.string(),
            tasks: z.array(z.string())
        })
    ),

    kpis: z.array(
        z.object({
            metric: z.string(),
            description: z.string(),
            measurement: z.string()
        })
    ),

    assumptions: z.array(z.string())

});
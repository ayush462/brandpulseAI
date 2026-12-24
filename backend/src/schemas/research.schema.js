import { z } from "zod";

export const researchSchema = z.object({

    summary: z.string(),

    businessModel: z.string(),

    products: z.array(z.string()),

    targetAudience: z.object({

        demographics: z.string(),

        incomeLevel: z.string(),

        interests: z.array(z.string())

    }),

    marketPositioning: z.string(),

    onlinePresence: z.array(
        z.object({
            platform: z.string(),
            description: z.string()
        })
    ),

    industryTrends: z.array(z.string()),

    growthOpportunities: z.array(z.string()),

    sources: z.array(
        z.object({
            title: z.string(),
            url: z.string()
        })
    ),

    limitations: z.array(z.string())

});
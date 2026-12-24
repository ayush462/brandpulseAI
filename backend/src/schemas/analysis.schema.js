import { z } from "zod";

export const analysisSchema = z.object({

    summary: z.string(),

    positioning: z.string(),

    swot: z.object({

        strengths: z.array(z.string()),

        weaknesses: z.array(z.string()),

        opportunities: z.array(z.string()),

        threats: z.array(z.string())

    }),

    competitiveAdvantages: z.array(z.string()),

    marketGaps: z.array(z.string()),

    targetAudience: z.string(),

    limitations: z.array(z.string())

});
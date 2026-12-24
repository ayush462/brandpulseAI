import { z } from "zod";

export const competitorSchema = z.object({

    name: z.string().trim().min(1).max(150)
        .describe("Name of the competitor"),

    website: z.string().url().nullable()
        .describe("Official website of the competitor"),

    description: z.string().min(1)
        .describe("Business model and reason it competes with the brand")

});

export const competitorDiscoverySchema = z.object({

    competitors: z.array(competitorSchema)
        .max(10)

});
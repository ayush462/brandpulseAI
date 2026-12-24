import { z } from "zod";

export const chatbotSchema = z.object({

    answer: z.string()
        .describe("Main response to the user's question"),

    summary: z.string()
        .describe("Short summary of the response"),

    recommendations: z.array(z.string())
        .describe("Actionable recommendations, empty if not needed"),

    followUpQuestions: z.array(z.string())
        .describe("Relevant follow-up questions, maximum three")

});
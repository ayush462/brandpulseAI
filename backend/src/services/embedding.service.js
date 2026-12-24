import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

export const generateEmbedding = async (
    text,
    taskType = "RETRIEVAL_DOCUMENT"
) => {

    if (typeof text !== "string" || !text.trim()) {
        throw new Error("Valid text is required");
    }

    const response = await ai.models.embedContent({
        model: "gemini-embedding-001",
        contents: text,
        config: {
            outputDimensionality: 768,
            taskType
        }
    });

    const embedding = response.embeddings?.[0]?.values;

    if (!embedding || embedding.length !== 768) {
        throw new Error("Invalid embedding generated");
    }

    return embedding;
};
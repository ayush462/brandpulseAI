import llm from "../config/llm.js";
import { researchAgent } from "../agents/research.agent.js";
import {
    SystemMessage,
    HumanMessage
} from "@langchain/core/messages";

export const analyzeBrand = async (brand) => {

    const response = await llm.invoke([
        new SystemMessage(`
            You are a professional brand analyst.

            Analyze the provided brand based on
            the available information.

            Identify:
            1. Business model
            2. Target audience
            3. Market positioning
            4. Strengths
            5. Potential opportunities

            Do not invent facts.
            Clearly mention assumptions.
        `),

        new HumanMessage(`
            Brand Name: ${brand.name}
            Website: ${brand.website || "Not provided"}
            Description: ${brand.description || "Not provided"}
        `)
    ]);

    return response.content;
};
export const researchBrand = async (brand) => {

    const query = `
        Perform detailed market research for this brand.

        Brand Name: ${brand.name}
        Website: ${brand.website || "Not provided"}
        Description: ${brand.description || "Not provided"}

        Research the following:

        1. Business model
        2. Target audience
        3. Major competitors
        4. Market positioning
        5. Industry trends
        6. Growth opportunities

        Include relevant source URLs.
        Distinguish verified facts from assumptions.
    `;

    return await researchAgent(query);
};
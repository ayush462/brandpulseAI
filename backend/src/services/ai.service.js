import llm from "../config/llm.js";
import { researchAgent } from "../agents/research.agent.js";
import {
    SystemMessage,
    HumanMessage
} from "@langchain/core/messages";
import {
    competitorDiscoveryAgent
} from "../agents/competitor.agent.js";

import * as competitorService
    from "./competitor.service.js";
import { brandGraph } from "../graphs/brand.graph.js";
import * as brandService from "./brand.service.js";
import AppError from "../utils/AppError.js";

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
export const discoverCompetitors = async (brand) => {

    const result = await competitorDiscoveryAgent(brand);

    // Exclude the original brand and repeated names

    const seen = new Set();

    const competitors = result.competitors.filter(
        competitor => {

            const name = competitor.name
                .trim()
                .toLowerCase();

            if (name === brand.name.trim().toLowerCase()) {
                return false;
            }

            if (seen.has(name)) {
                return false;
            }

            seen.add(name);

            return true;
        }
    );

    // Persist validated competitors

    const savedCompetitors =
        await competitorService.saveDiscoveredCompetitors(
            brand.id,
            competitors
        );

    return {
        discovered: competitors.length,
        saved: savedCompetitors.length,
        skipped: competitors.length - savedCompetitors.length,
        competitors: savedCompetitors
    };
};
export const generateBrandReport = async (brandId, userId) => {

    const brand = await brandService.getBrandById(
        brandId,
        userId
    );

    if (!brand) {
        throw new AppError("Brand not found", 404);
    }

    const result = await brandGraph.invoke({
        brand
    });

    return {
        brand: result.brand,
        research: result.research,
        competitors: result.competitors,
        analysis: result.analysis,
        strategy: result.strategy
    };
};
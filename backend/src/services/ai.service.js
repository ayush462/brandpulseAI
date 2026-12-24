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
import pool from "../config/db.js";
import * as reportService from "./report.service.js";
import { indexAgentResult } from "./indexing.service.js";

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
export const generateBrandReport = async (
    brandId,
    userId
) => {

    // Step 1: Verify brand ownership

    const brand = await brandService.getBrandById(
        brandId,
        userId
    );

    if (!brand) {
        throw new AppError("Brand not found", 404);
    }


    // Step 2: Execute AI workflow

    const result = await brandGraph.invoke({
        brand
    });


    // Step 3: Acquire database connection

    const client = await pool.connect();

    // NEW: Declare outside transaction

    let savedReport;

    try {

        // Step 4: Start transaction

        await client.query("BEGIN");


        // Recheck ownership

        const ownedBrand = await client.query(`
            SELECT id
            FROM brands
            WHERE id = $1 AND user_id = $2
            FOR UPDATE
        `, [brandId, userId]);

        if (!ownedBrand.rows.length) {
            throw new AppError("Brand not found", 404);
        }


        // Step 5: Filter competitors

        const seen = new Set();

        const competitors = result.competitors.filter(
            competitor => {

                const name = competitor.name
                    .trim()
                    .toLowerCase();

                if (!name ||
                    name === brand.name.trim().toLowerCase() ||
                    seen.has(name)
                ) {
                    return false;
                }

                seen.add(name);

                return true;
            }
        );


        // Step 6: Save discovered competitors

        await competitorService.saveDiscoveredCompetitors(
            brandId,
            competitors,
            client
        );


        // Step 7: Save complete AI report

        savedReport = await reportService.createReport(
            brandId,
            {
                ...result,
                competitors
            },
            client
        );


        // Step 8: Commit transaction

        await client.query("COMMIT");

    } catch (error) {

        await client.query("ROLLBACK");

        throw error;

    } finally {

        client.release();

    }


    // NEW Step 9: Automatically index agent results

    await indexAgentResult(
        brandId,
        "research",
        savedReport.research
    );

    await indexAgentResult(
        brandId,
        "competitors",
        savedReport.competitors
    );

    await indexAgentResult(
        brandId,
        "analysis",
        savedReport.analysis
    );

    await indexAgentResult(
        brandId,
        "strategy",
        savedReport.strategy
    );


    // Step 10: Return final response

    return {
        id: savedReport.id,
        brand: savedReport.brand_snapshot,
        research: savedReport.research,
        competitors: savedReport.competitors,
        analysis: savedReport.analysis,
        strategy: savedReport.strategy,
        created_at: savedReport.created_at
    };
};
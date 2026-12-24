import { tool } from "@langchain/core/tools";
import { z } from "zod";

import * as brandService from "../services/brand.service.js";

import * as competitorService from "../services/competitor.service.js";


export const createBrandTools = (brandId, userId) => {

    // Tool 1: Get brand details

    const getBrandDetails = tool(

        async () => {

            const brand = await brandService.getBrandById(
                brandId,
                userId
            );

            return JSON.stringify(
                brand || { error: "Brand not found" }
            );
        },

        {
            name: "get_brand_details",

            description:
                "Retrieve the current brand's registered details from the database.",

            schema: z.object({})
        }
    );


    // Tool 2: Get competitors

    const getCompetitors = tool(

        async () => {

            const competitors =
                await competitorService.getCompetitors(
                    brandId
                );

            return JSON.stringify(competitors);
        },

        {
            name: "get_competitors",

            description:
                "Retrieve the current brand's saved competitors from the database.",

            schema: z.object({})
        }
    );


    return [
        getBrandDetails,
        getCompetitors
    ];
};
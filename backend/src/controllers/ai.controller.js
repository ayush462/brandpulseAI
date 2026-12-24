import * as aiService from "../services/ai.service.js";
import * as brandService from "../services/brand.service.js";

import asyncHandler from "../utils/asyncHandler.js";
import AppError from "../utils/AppError.js";

export const analyzeBrand = asyncHandler(async (req, res) => {

    const brand = await brandService.getBrandById(
        req.params.brandId,
        req.user.id
    );

    if (!brand) {
        throw new AppError("Brand not found", 404);
    }

    const analysis = await aiService.analyzeBrand(brand);

    return res.status(200).json({
        success: true,
        brandId: brand.id,
        analysis
    });
});
export const researchBrand = asyncHandler(async (req, res) => {

    const brand = await brandService.getBrandById(
        req.params.brandId,
        req.user.id
    );

    if (!brand) {
        throw new AppError("Brand not found", 404);
    }

    const research = await aiService.researchBrand(brand);

    return res.status(200).json({
        success: true,
        brandId: brand.id,
        research
    });
});
export const discoverCompetitors = asyncHandler(
    async (req, res) => {

        const brand = await brandService.getBrandById(
            req.params.brandId,
            req.user.id
        );

        if (!brand) {
            throw new AppError("Brand not found", 404);
        }

        const result = await aiService.discoverCompetitors(
            brand
        );

        return res.status(200).json({
            success: true,
            brandId: brand.id,
            ...result
        });
    }
);
export const generateBrandReport = asyncHandler(
    async (req, res) => {

        const result = await aiService.generateBrandReport(
            req.params.brandId,
            req.user.id
        );

        return res.status(200).json({
            success: true,
            message: "Brand report generated successfully",
            data: result
        });
    }
);
import * as competitorService from "../services/competitor.service.js";
import asyncHandler from "../utils/asyncHandler.js";
import AppError from "../utils/AppError.js";

export const createCompetitor = asyncHandler(async (req, res) => {

    const competitor = await competitorService.createCompetitor(
        req.brand.id,
        req.body
    );

    return res.status(201).json({
        success: true,
        competitor
    });
});

export const getCompetitors = asyncHandler(async (req, res) => {

    const competitors = await competitorService.getCompetitors(
        req.brand.id
    );

    return res.status(200).json({
        success: true,
        competitors
    });
});

export const updateCompetitor = asyncHandler(async (req, res) => {

    const competitor = await competitorService.updateCompetitor(
        req.params.id,
        req.brand.id,
        req.body
    );

    if (!competitor) {
        throw new AppError("Competitor not found", 404);
    }

    return res.status(200).json({
        success: true,
        competitor
    });
});

export const deleteCompetitor = asyncHandler(async (req, res) => {

    const competitor = await competitorService.deleteCompetitor(
        req.params.id,
        req.brand.id
    );

    if (!competitor) {
        throw new AppError("Competitor not found", 404);
    }

    return res.status(200).json({
        success: true,
        message: "Competitor deleted"
    });
});

import * as competitorService from "../services/competitor.service.js";

export const createCompetitor = async (req, res) => {
    try {
        const { name } = req.body;

        if (typeof name !== "string" || !name.trim()) {
            return res.status(400).json({
                message: "Competitor name is required"
            });
        }

        const competitor = await competitorService.createCompetitor(
            req.brand.id,
            req.body
        );

        return res.status(201).json({
            success: true,
            competitor
        });

    } catch (error) {
        if (error.code === "23505") {
            return res.status(409).json({
                message: "Competitor already exists"
            });
        }

        return res.status(500).json({
            message: "Failed to create competitor"
        });
    }
};

export const getCompetitors = async (req, res) => {
    try {
        const competitors = await competitorService.getCompetitors(
            req.brand.id
        );

        return res.status(200).json({
            success: true,
            competitors
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch competitors"
        });
    }
};

export const updateCompetitor = async (req, res) => {
    try {
        if (
            req.body.name !== undefined &&
            (typeof req.body.name !== "string" ||
             !req.body.name.trim())
        ) {
            return res.status(400).json({
                message: "Invalid competitor name"
            });
        }

        const competitor = await competitorService.updateCompetitor(
            req.params.id,
            req.brand.id,
            req.body
        );

        if (!competitor) {
            return res.status(404).json({
                message: "Competitor not found"
            });
        }

        return res.status(200).json({
            success: true,
            competitor
        });

    } catch (error) {
        if (error.code === "23505") {
            return res.status(409).json({
                message: "Competitor already exists"
            });
        }

        return res.status(500).json({
            message: "Failed to update competitor"
        });
    }
};

export const deleteCompetitor = async (req, res) => {
    try {
        const competitor = await competitorService.deleteCompetitor(
            req.params.id,
            req.brand.id
        );

        if (!competitor) {
            return res.status(404).json({
                message: "Competitor not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Competitor deleted"
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to delete competitor"
        });
    }
};
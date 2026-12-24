import * as brandService from "../services/brand.service.js";

export const createBrand = async (req, res) => {
    try {
        const { name } = req.body;

        if (typeof name !== "string" || !name.trim()) {
            return res.status(400).json({
                message: "Brand name is required"
            });
        }

        const brand = await brandService.createBrand(
            req.user.id,
            req.body
        );

        return res.status(201).json({
            success: true,
            brand
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Failed to create brand"
        });
    }
};

export const getBrands = async (req, res) => {
    try {
        const brands = await brandService.getBrands(
            req.user.id
        );

        return res.status(200).json({
            success: true,
            brands
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch brands"
        });
    }
};

export const getBrandById = async (req, res) => {
    try {
        const brand = await brandService.getBrandById(
            req.params.id,
            req.user.id
        );

        if (!brand) {
            return res.status(404).json({
                message: "Brand not found"
            });
        }

        return res.status(200).json({
            success: true,
            brand
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch brand"
        });
    }
};
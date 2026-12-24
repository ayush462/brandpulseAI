import * as brandService from "../services/brand.service.js";
import asyncHandler from "../utils/asyncHandler.js";
import AppError from "../utils/AppError.js";

export const createBrand = asyncHandler(async (req, res) => {

    const brand = await brandService.createBrand(
        req.user.id,
        req.body
    );

    return res.status(201).json({
        success: true,
        brand
    });
});

export const getBrands = asyncHandler(async (req, res) => {

    const brands = await brandService.getBrands(
        req.user.id
    );

    return res.status(200).json({
        success: true,
        brands
    });
});

export const getBrandById = asyncHandler(async (req, res) => {

    const brand = await brandService.getBrandById(
        req.params.id,
        req.user.id
    );

    if (!brand) {
        throw new AppError("Brand not found", 404);
    }

    return res.status(200).json({
        success: true,
        brand
    });
});
export const updateBrand = asyncHandler(async (req, res) => {

    const brand = await brandService.updateBrand(
        req.params.id,
        req.user.id,
        req.body
    );

    if (!brand) {
        throw new AppError("Brand not found", 404);
    }

    return res.status(200).json({
        success: true,
        brand
    });
});

export const deleteBrand = asyncHandler(async (req, res) => {

    const brand = await brandService.deleteBrand(
        req.params.id,
        req.user.id
    );

    if (!brand) {
        throw new AppError("Brand not found", 404);
    }

    return res.status(200).json({
        success: true,
        message: "Brand deleted successfully"
    });
});
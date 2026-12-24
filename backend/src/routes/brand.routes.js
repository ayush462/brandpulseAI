import express from "express";

import {
    createBrand,
    getBrands,
    getBrandById,
    updateBrand,
    deleteBrand
} from "../controllers/brand.controller.js";

import { protect } from "../middlewares/auth.middleware.js";

import {
    validate,
    validateUUID
} from "../middlewares/validate.middleware.js";

import {
    createBrandSchema,
    updateBrandSchema
} from "../validators/brand.validator.js";

const router = express.Router();

router.use(protect);

router.post("/", validate(createBrandSchema), createBrand);

router.get("/", getBrands);

router.get("/:id", validateUUID("id"), getBrandById);

router.patch(
    "/:id",
    validateUUID("id"),
    validate(updateBrandSchema),
    updateBrand
);

router.delete("/:id", validateUUID("id"), deleteBrand);

export default router;
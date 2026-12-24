import express from "express";

import {
    createBrand,
    getBrands,
    getBrandById
} from "../controllers/brand.controller.js";

import { protect } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.use(protect);

router.post("/", createBrand);
router.get("/", getBrands);
router.get("/:id", getBrandById);

export default router;
import express from "express";
import { analyzeBrand, researchBrand } from "../controllers/ai.controller.js";
import { protect } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/analyze/:brandId", protect, analyzeBrand);
router.post("/research/:brandId", protect, researchBrand);

export default router;
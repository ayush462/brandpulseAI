import express from "express";
import { analyzeBrand } from "../controllers/ai.controller.js";
import { protect } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/analyze/:brandId", protect, analyzeBrand);

export default router;
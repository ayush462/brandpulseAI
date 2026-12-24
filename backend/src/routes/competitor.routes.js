import express from "express";

import {
    createCompetitor,
    getCompetitors,
    updateCompetitor,
    deleteCompetitor
} from "../controllers/competitor.controller.js";

import { protect } from "../middlewares/auth.middleware.js";

import {
    verifyBrandOwnership
} from "../middlewares/brand.middleware.js";

const router = express.Router({
    mergeParams: true
});

router.use(protect);
router.use(verifyBrandOwnership);

router.post("/", createCompetitor);
router.get("/", getCompetitors);
router.patch("/:id", updateCompetitor);
router.delete("/:id", deleteCompetitor);

export default router;
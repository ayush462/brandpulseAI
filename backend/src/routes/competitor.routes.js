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

import {
    validate,
    validateUUID
} from "../middlewares/validate.middleware.js";

import {
    createCompetitorSchema,
    updateCompetitorSchema
} from "../validators/competitor.validator.js";

const router = express.Router({
    mergeParams: true
});

router.use(protect);

router.use(validateUUID("brandId"));

router.use(verifyBrandOwnership);

router.post(
    "/",
    validate(createCompetitorSchema),
    createCompetitor
);

router.get("/", getCompetitors);

router.patch(
    "/:id",
    validateUUID("id"),
    validate(updateCompetitorSchema),
    updateCompetitor
);

router.delete(
    "/:id",
    validateUUID("id"),
    deleteCompetitor
);

export default router;
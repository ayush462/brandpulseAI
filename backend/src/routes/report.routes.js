import express from "express";

import {
    getReports,
    getReportById,
    getLatestReport,
    deleteReport
} from "../controllers/report.controller.js";

import { protect } from "../middlewares/auth.middleware.js";


const router = express.Router();

router.use(protect);


router.get(
    "/brand/:brandId",
    getReports
);

router.get(
    "/brand/:brandId/latest",
    getLatestReport
);

router.get(
    "/:reportId",
    getReportById
);

router.delete(
    "/:reportId",
    deleteReport
);


export default router;
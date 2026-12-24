import * as reportService from "../services/report.service.js";

import * as brandService from "../services/brand.service.js";

import asyncHandler from "../utils/asyncHandler.js";

import AppError from "../utils/AppError.js";


export const getReports = asyncHandler(async (req, res) => {

    const brand = await brandService.getBrandById(
        req.params.brandId,
        req.user.id
    );

    if (!brand) {
        throw new AppError("Brand not found", 404);
    }

    const reports = await reportService.getReports(
        req.params.brandId,
        req.user.id
    );

    return res.status(200).json({
        success: true,
        count: reports.length,
        reports
    });
});


export const getReportById = asyncHandler(async (req, res) => {

    const report = await reportService.getReportById(
        req.params.reportId,
        req.user.id
    );

    if (!report) {
        throw new AppError("Report not found", 404);
    }

    return res.status(200).json({
        success: true,
        report
    });
});


export const getLatestReport = asyncHandler(async (req, res) => {

    const report = await reportService.getLatestReport(
        req.params.brandId,
        req.user.id
    );

    if (!report) {
        throw new AppError("Report not found", 404);
    }

    return res.status(200).json({
        success: true,
        report
    });
});


export const deleteReport = asyncHandler(async (req, res) => {

    const report = await reportService.deleteReport(
        req.params.reportId,
        req.user.id
    );

    if (!report) {
        throw new AppError("Report not found", 404);
    }

    return res.status(200).json({
        success: true,
        message: "Report deleted successfully"
    });
});
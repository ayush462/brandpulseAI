import { getBrandById } from "../services/brand.service.js";

export const verifyBrandOwnership = async (req, res, next) => {
    try {
        const brand = await getBrandById(
            req.params.brandId,
            req.user.id
        );

        if (!brand) {
            return res.status(404).json({
                message: "Brand not found"
            });
        }

        req.brand = brand;

        next();

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Failed to verify brand ownership"
        });
    }
};
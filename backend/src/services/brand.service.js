import pool from "../config/db.js";

export const createBrand = async (userId, data) => {
    const { name, website, industry, description } = data;

    const result = await pool.query(
        `INSERT INTO brands
        (user_id, name, website, industry, description)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING *`,
        [userId, name, website, industry, description]
    );

    return result.rows[0];
};

export const getBrands = async (userId) => {
    const result = await pool.query(
        `SELECT * FROM brands
         WHERE user_id = $1
         ORDER BY created_at DESC`,
        [userId]
    );

    return result.rows;
};

export const getBrandById = async (brandId, userId) => {
    const result = await pool.query(
        `SELECT * FROM brands
         WHERE id = $1 AND user_id = $2`,
        [brandId, userId]
    );

    return result.rows[0];
};
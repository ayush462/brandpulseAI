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
export const updateBrand = async (brandId, userId, data) => {

    const { name, website, industry, description } = data;

    const result = await pool.query(
        `UPDATE brands
         SET name = COALESCE($1, name),
             website = COALESCE($2, website),
             industry = COALESCE($3, industry),
             description = COALESCE($4, description)
         WHERE id = $5 AND user_id = $6
         RETURNING *`,
        [name, website, industry, description, brandId, userId]
    );

    return result.rows[0];
};

export const deleteBrand = async (brandId, userId) => {

    const result = await pool.query(
        `DELETE FROM brands
         WHERE id = $1 AND user_id = $2
         RETURNING *`,
        [brandId, userId]
    );

    return result.rows[0];
};
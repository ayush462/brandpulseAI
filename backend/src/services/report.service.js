import pool from "../config/db.js";


export const createReport = async (
    brandId,
    report,
    db = pool
) => {

    const query = `
        INSERT INTO brand_reports (
            brand_id,
            brand_snapshot,
            research,
            competitors,
            analysis,
            strategy
        )
        VALUES (
            $1,
            $2::jsonb,
            $3::jsonb,
            $4::jsonb,
            $5::jsonb,
            $6::jsonb
        )
        RETURNING *
    `;

    const values = [
        brandId,
        JSON.stringify(report.brand),
        JSON.stringify(report.research),
        JSON.stringify(report.competitors),
        JSON.stringify(report.analysis),
        JSON.stringify(report.strategy)
    ];

    const result = await db.query(query, values);

    return result.rows[0];
};

export const getReports = async (brandId, userId) => {

    const result = await pool.query(`
        SELECT
            r.id,
            r.brand_id,
            r.created_at,
            r.research ->> 'summary' AS summary,
            jsonb_array_length(r.competitors)
                AS competitor_count

        FROM brand_reports r

        INNER JOIN brands b
            ON r.brand_id = b.id

        WHERE r.brand_id = $1
            AND b.user_id = $2

        ORDER BY r.created_at DESC, r.id DESC
    `, [brandId, userId]);

    return result.rows;
};
export const getReportById = async (reportId, userId) => {

    const result = await pool.query(`
        SELECT r.*

        FROM brand_reports r

        INNER JOIN brands b
            ON r.brand_id = b.id

        WHERE r.id = $1
            AND b.user_id = $2

    `, [reportId, userId]);

    return result.rows[0];
};
export const getLatestReport = async (brandId, userId) => {

    const result = await pool.query(`
        SELECT r.*

        FROM brand_reports r

        INNER JOIN brands b
            ON r.brand_id = b.id

        WHERE r.brand_id = $1
            AND b.user_id = $2

        ORDER BY r.created_at DESC, r.id DESC

        LIMIT 1

    `, [brandId, userId]);

    return result.rows[0];
};
export const deleteReport = async (reportId, userId) => {

    const result = await pool.query(`
        DELETE FROM brand_reports r

        USING brands b

        WHERE r.brand_id = b.id
            AND r.id = $1
            AND b.user_id = $2

        RETURNING r.id

    `, [reportId, userId]);

    return result.rows[0];
};
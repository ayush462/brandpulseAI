import pool from "../config/db.js";

export const createCompetitor = async (
    brandId, data, source = "manual"
) => {
    const { name, website, description } = data;

    const result = await pool.query(
        `INSERT INTO competitors
        (brand_id, name, website, description, source)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING *`,
        [brandId, name, website, description, source]
    );

    return result.rows[0];
};

export const getCompetitors = async (brandId) => {
    const result = await pool.query(
        `SELECT * FROM competitors
         WHERE brand_id = $1
         ORDER BY created_at DESC`,
        [brandId]
    );

    return result.rows;
};

export const updateCompetitor = async (
    id, brandId, data
) => {
    const { name, website, description } = data;

    const result = await pool.query(
        `UPDATE competitors
         SET name = COALESCE($1, name),
             website = COALESCE($2, website),
             description = COALESCE($3, description)
         WHERE id = $4 AND brand_id = $5
         RETURNING *`,
        [name, website, description, id, brandId]
    );

    return result.rows[0];
};

export const deleteCompetitor = async (id, brandId) => {
    const result = await pool.query(
        `DELETE FROM competitors
         WHERE id = $1 AND brand_id = $2
         RETURNING *`,
        [id, brandId]
    );

    return result.rows[0];
};
export const saveDiscoveredCompetitors = async (
    brandId,
    competitors,
    db = pool
) => {

    const ownTransaction = db === pool;

    const client = ownTransaction
        ? await pool.connect()
        : db;

    try {

        if (ownTransaction) {
            await client.query("BEGIN");
        }

        const savedCompetitors = [];

        for (const competitor of competitors) {

            const { name, website, description } = competitor;

            const result = await client.query(
                `
                INSERT INTO competitors
                (brand_id, name, website, description, source)

                VALUES ($1, $2, $3, $4, $5)

                ON CONFLICT (brand_id, name)
                DO NOTHING

                RETURNING *
                `,
                [
                    brandId,
                    name,
                    website,
                    description,
                    "ai"
                ]
            );

            if (result.rows.length > 0) {
                savedCompetitors.push(result.rows[0]);
            }
        }

        if (ownTransaction) {
            await client.query("COMMIT");
        }

        return savedCompetitors;

    } catch (error) {

        if (ownTransaction) {
            await client.query("ROLLBACK");
        }

        throw error;

    } finally {

        if (ownTransaction) {
            client.release();
        }
    }
};
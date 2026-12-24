import pool from "../config/db.js";

import pgvector from "pgvector";

import { generateEmbedding }
    from "./embedding.service.js";

import { chunkText }
    from "../utils/chunkText.js";


export const storeKnowledge = async (
    brandId,
    sourceType,
    data,
    metadata = {}
) => {

    const text = typeof data === "string"
        ? data
        : JSON.stringify(data, null, 2);

    const chunks = chunkText(text);

    const documents = [];

    // Generate embeddings before starting
    // the database transaction

    for (let i = 0; i < chunks.length; i++) {

        const embedding = await generateEmbedding(
            chunks[i]
        );

        documents.push({
            content: chunks[i],
            embedding,
            metadata: {
                ...metadata,
                chunkIndex: i,
                totalChunks: chunks.length
            }
        });
    }

    const client = await pool.connect();

    try {

        await client.query("BEGIN");
        await client.query(
    `DELETE FROM knowledge_documents
     WHERE brand_id = $1
     AND source_type = $2`,
    [brandId, sourceType]
);

        const savedDocuments = [];

        for (const doc of documents) {

            const result = await client.query(
                `INSERT INTO knowledge_documents
                (
                    brand_id,
                    source_type,
                    content,
                    embedding,
                    metadata
                )
                VALUES ($1, $2, $3, $4::vector, $5)
                RETURNING id, source_type, metadata`,
                [
                    brandId,
                    sourceType,
                    doc.content,
                    pgvector.toSql(doc.embedding),
                    JSON.stringify(doc.metadata)
                ]
            );

            savedDocuments.push(result.rows[0]);
        }

        await client.query("COMMIT");

        return savedDocuments;

    } catch (error) {

        await client.query("ROLLBACK");

        throw error;

    } finally {

        client.release();
    }
};
export const searchKnowledge = async (
    brandId,
    query,
    limit = 5
) => {

    const embedding = await generateEmbedding(
        query,
        "RETRIEVAL_QUERY"
    );

    const result = await pool.query(
        `SELECT
            id,
            source_type,
            content,
            metadata,
            1 - (embedding <=> $2::vector)
                AS similarity

        FROM knowledge_documents

        WHERE brand_id = $1

        ORDER BY embedding <=> $2::vector

        LIMIT $3`,

        [
            brandId,
            pgvector.toSql(embedding),
            limit
        ]
    );

    return result.rows;
};
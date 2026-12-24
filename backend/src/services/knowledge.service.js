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
import pool from "../config/db.js";

export const createConversation = async (
    userId,
    brandId,
    title = "New Conversation"
) => {

    const result = await pool.query(
        `INSERT INTO conversations
         (user_id, brand_id, title)
         SELECT $1, id, $3
         FROM brands
         WHERE id = $2 AND user_id = $1
         RETURNING *`,
        [userId, brandId, title]
    );

    return result.rows[0];
};
export const saveMessage = async (
    conversationId,
    userId,
    role,
    content
) => {

    const result = await pool.query(
        `INSERT INTO messages
         (conversation_id, role, content)
         SELECT id, $3, $4
         FROM conversations
         WHERE id = $1 AND user_id = $2
         RETURNING *`,
        [conversationId, userId, role, content]
    );

    return result.rows[0];
};
export const getMessages = async (
    conversationId,
    userId,
    limit = 20
) => {

    const result = await pool.query(
        `SELECT m.role, m.content
         FROM messages m
         JOIN conversations c
         ON c.id = m.conversation_id
         WHERE m.conversation_id = $1
         AND c.user_id = $2
         ORDER BY m.created_at DESC, m.id DESC
         LIMIT $3`,
        [conversationId, userId, limit]
    );

    return result.rows.reverse();
};
export const getConversations = async (
    userId,
    brandId
) => {

    const result = await pool.query(
        `SELECT * FROM conversations
         WHERE user_id = $1
         AND brand_id = $2
         ORDER BY created_at DESC`,
        [userId, brandId]
    );

    return result.rows;
};
export const getConversationById = async (
    conversationId,
    userId
) => {

    const result = await pool.query(
        `SELECT * FROM conversations
         WHERE id = $1 AND user_id = $2`,
        [conversationId, userId]
    );

    return result.rows[0];
};
import * as memoryService from "../services/memory.service.js";

import * as chatService from "../services/chat.service.js";

import asyncHandler from "../utils/asyncHandler.js";

import AppError from "../utils/AppError.js";


export const createConversation = asyncHandler(
    async (req, res) => {

        const { brandId, title } = req.body;

        const conversation =
            await memoryService.createConversation(
                req.user.id,
                brandId,
                title
            );

        if (!conversation) {
            throw new AppError("Brand not found", 404);
        }

        return res.status(201).json({
            success: true,
            conversation
        });
    }
);


export const sendMessage = asyncHandler(
    async (req, res) => {

        const { message } = req.body;

        if (typeof message !== "string" || !message.trim()) {
            throw new AppError("Message is required", 400);
        }

        const result = await chatService.sendMessage(
            req.params.conversationId,
            req.user.id,
            message.trim()
        );

        return res.status(200).json({
            success: true,
            ...result
        });
    }
);


export const getMessages = asyncHandler(
    async (req, res) => {

        const conversation =
            await memoryService.getConversationById(
                req.params.conversationId,
                req.user.id
            );

        if (!conversation) {
            throw new AppError("Conversation not found", 404);
        }

        const messages = await memoryService.getMessages(
            req.params.conversationId,
            req.user.id
        );

        return res.status(200).json({
            success: true,
            messages
        });
    }
);


export const getConversations = asyncHandler(
    async (req, res) => {

        const conversations =
            await memoryService.getConversations(
                req.user.id,
                req.params.brandId
            );

        return res.status(200).json({
            success: true,
            conversations
        });
    }
);
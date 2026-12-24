import * as memoryService from "./memory.service.js";

import { chatbotAgent } from "../agents/chatbot.agent.js";

import { retrieveContext } from "./rag.service.js";

import AppError from "../utils/AppError.js";


export const sendMessage = async (
    conversationId,
    userId,
    message
) => {

    const conversation =
        await memoryService.getConversationById(
            conversationId,
            userId
        );

    if (!conversation) {
        throw new AppError(
            "Conversation not found",
            404
        );
    }


    const history = await memoryService.getMessages(
        conversationId,
        userId
    );


    const { context, sources } = await retrieveContext(
        conversation.brand_id,
        message,
        5
    );


    const { response, executedTools } =
        await chatbotAgent(
            history,
            message,
            context,
            conversation.brand_id,
            userId
        );


    await memoryService.saveMessage(
        conversationId,
        userId,
        "user",
        message
    );


    await memoryService.saveMessage(
        conversationId,
        userId,
        "assistant",
        JSON.stringify(response)
    );


    return {
        conversationId,
        message: response,
        sources,
        executedTools
    };
};
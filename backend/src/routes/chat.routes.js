import express from "express";

import * as chatController from "../controllers/chat.controller.js";

import { protect } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.use(protect);

router.post(
    "/conversations",
    chatController.createConversation
);

router.get(
    "/conversations/brand/:brandId",
    chatController.getConversations
);

router.post(
    "/conversations/:conversationId/messages",
    chatController.sendMessage
);

router.get(
    "/conversations/:conversationId/messages",
    chatController.getMessages
);

export default router;
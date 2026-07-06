const express = require("express");
const router = express.Router();
const chatController = require("../controllers/chatController");
const authController = require("../controllers/authController");

router.use(authController.protect);

router.get("/conversations", chatController.getMyConversations);
router.get("/unread-count", chatController.getUnreadCount);
router.post("/conversations/start", chatController.getOrCreateConversation);
router.get("/conversations/:conversationId/messages", chatController.getMessages);

router.patch("/messages/:messageId", chatController.editMessage);
router.delete("/messages/:messageId", chatController.deleteMessage);

module.exports = router;

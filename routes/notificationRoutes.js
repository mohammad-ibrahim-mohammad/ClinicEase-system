const express = require("express");
const router = express.Router();
const notificationController = require("../controllers/notificationController");
const authController = require("../controllers/authController");

router.use(authController.protect);

router.get("/my-notifications", notificationController.getMyNotifications);
router.get("/unread-count", notificationController.getUnreadCount);
router.patch("/mark-all-read", notificationController.markAllAsRead);
router.delete("/clear-all", notificationController.deleteAll);
router.patch("/:id/read", notificationController.markAsRead);
router.delete("/:id", notificationController.deleteOne);

module.exports = router;

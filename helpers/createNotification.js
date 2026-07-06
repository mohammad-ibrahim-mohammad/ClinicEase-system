const Notification = require("../models/NotificationModel");

const createNotification = async ({ recipient, booking, conversation, type, title, message }) => {
  const notification = await Notification.create({
    recipient,
    booking,
    conversation,
    type,
    title,
    message,
  });

  try {
    const { getIO } = require("../socket");
    getIO().to(`user_${recipient}`).emit("new_notification", {
      _id: notification._id,
      type,
      title,
      message,
      conversationId: conversation || null,
      isRead: false,
      createdAt: notification.createdAt,
    });
  } catch (_) {}

  return notification;
};

module.exports = createNotification;

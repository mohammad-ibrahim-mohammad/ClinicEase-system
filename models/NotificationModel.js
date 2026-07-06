const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema(
  {
    recipient: {
      type: mongoose.Schema.ObjectId,
      ref: "User",
      required: true,
    },

    booking: {
      type: mongoose.Schema.ObjectId,
      ref: "Booking",
    },

    conversation: {
      type: mongoose.Schema.ObjectId,
      ref: "Conversation",
    },

    type: {
      type: String,
      enum: [
        "booking-created",
        "booking-confirmed",
        "booking-rescheduled",
        "booking-cancelled",
        "chat-message",
      ],
    },

    title: String,

    message: String,

    isRead: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Notification", notificationSchema);

const mongoose = require("mongoose");

const conversationSchema = new mongoose.Schema(
  {
    doctor: {
      type: mongoose.Schema.ObjectId,
      ref: "User",
      required: [true, "Conversation must have a doctor"],
    },
    patient: {
      type: mongoose.Schema.ObjectId,
      ref: "User",
      required: [true, "Conversation must have a patient"],
    },
    appointmentId: {
      type: mongoose.Schema.ObjectId,
      ref: "Booking",
      default: null,
    },
    lastMessage: {
      type: String,
      default: "",
    },
    lastMessageAt: {
      type: Date,
      default: null,
    },
    unreadByPatient: {
      type: Number,
      default: 0,
    },
    unreadByDoctor: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

conversationSchema.index({ doctor: 1, patient: 1, appointmentId: 1 }, { unique: true });

module.exports = mongoose.model("Conversation", conversationSchema);

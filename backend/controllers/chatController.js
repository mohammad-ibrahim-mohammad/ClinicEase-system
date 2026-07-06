const catchAsync = require("../utils/catchAsync");
const AppError = require("../utils/appError");
const Conversation = require("../models/ConversationModel");
const ChatMessage = require("../models/ChatMessageModel");
const User = require("../models/UserModel");

/* ─── Access guard ────────────────────────────────────────────────────────── */
const canAccessConversation = (userId, conversation) => {
  if (!conversation) return false;
  const doctorId = conversation.doctor?._id
    ? conversation.doctor._id.toString()
    : conversation.doctor?.toString();
  const patientId = conversation.patient?._id
    ? conversation.patient._id.toString()
    : conversation.patient?.toString();
  return doctorId === userId || patientId === userId;
};

/* ─── Start / get conversation ────────────────────────────────────────────── */
exports.getOrCreateConversation = catchAsync(async (req, res, next) => {
  const { doctorId, appointmentId } = req.body;
  const userId = req.user.id;

  if (req.user.role !== "user") {
    return next(new AppError("Only patients can start conversations", 403));
  }
  if (!doctorId) {
    return next(new AppError("doctorId is required", 400));
  }

  const doctor = await User.findOne({ _id: doctorId, role: "doctor" });
  if (!doctor) return next(new AppError("Doctor not found", 404));

  const filter = { doctor: doctorId, patient: userId, appointmentId: appointmentId || null };

  let conversation = await Conversation.findOne(filter)
    .populate("doctor", "name photo role")
    .populate("patient", "name photo");

  if (!conversation) {
    conversation = await Conversation.create({
      doctor: doctorId,
      patient: userId,
      appointmentId: appointmentId || null,
    });
    await conversation.populate("doctor", "name photo role");
    await conversation.populate("patient", "name photo");
  }

  res.status(200).json({ status: "success", data: { conversation } });
});

/* ─── List conversations ──────────────────────────────────────────────────── */
exports.getMyConversations = catchAsync(async (req, res, next) => {
  if (req.user.role === "admin") {
    return next(new AppError("Admins do not have access to chat", 403));
  }

  const query =
    req.user.role === "user" ? { patient: req.user.id } : { doctor: req.user.id };

  const conversations = await Conversation.find(query)
    .populate("doctor", "name photo role")
    .populate("patient", "name photo")
    .sort("-lastMessageAt -createdAt");

  res.status(200).json({
    status: "success",
    results: conversations.length,
    data: { conversations },
  });
});

/* ─── Get messages (newest-first page, client reverses for display) ────────── */
exports.getMessages = catchAsync(async (req, res, next) => {
  if (req.user.role === "admin") {
    return next(new AppError("Admins do not have access to chat", 403));
  }

  const { conversationId } = req.params;
  const page = Math.max(Number(req.query.page) || 1, 1);
  const limit = Math.min(Number(req.query.limit) || 50, 100);
  const skip = (page - 1) * limit;

  const conversation = await Conversation.findById(conversationId)
    .populate("doctor", "name")
    .populate("patient", "name");

  if (!conversation) return next(new AppError("Conversation not found", 404));
  if (!canAccessConversation(req.user.id, conversation)) {
    return next(new AppError("Not authorized to view these messages", 403));
  }

  const total = await ChatMessage.countDocuments({ conversation: conversationId });

  /* Sort newest-first so skip from end gives the correct page window.
     Client reverses the array to display oldest→newest top-to-bottom. */
  const messages = await ChatMessage.find({ conversation: conversationId })
    .populate("sender", "name photo role")
    .sort("-createdAt")
    .skip(skip)
    .limit(limit);

  /* Normalize sender to include plain string senderId */
  const normalized = messages.map((m) => {
    const obj = m.toObject();
    const senderDoc = obj.sender;
    obj.senderId = senderDoc?._id
      ? senderDoc._id.toString()
      : senderDoc?.toString?.() ?? "";
    obj.receiverId = obj.receiver?.toString?.() ?? "";
    return obj;
  });

  /* Mark messages received by this user as read */
  await ChatMessage.updateMany(
    { conversation: conversationId, receiver: req.user.id, isRead: false },
    { isRead: true, readAt: new Date() }
  );

  const isPatient =
    (conversation.patient?._id || conversation.patient).toString() === req.user.id;
  await Conversation.findByIdAndUpdate(conversationId, {
    [isPatient ? "unreadByPatient" : "unreadByDoctor"]: 0,
  });

  res.status(200).json({
    status: "success",
    results: normalized.length,
    total,
    page,
    hasMore: skip + normalized.length < total,
    data: { messages: normalized },
  });
});

/* ─── Edit message ────────────────────────────────────────────────────────── */
exports.editMessage = catchAsync(async (req, res, next) => {
  const { messageId } = req.params;
  const { content } = req.body;
  const userId = req.user.id;

  if (!content?.trim()) return next(new AppError("Content is required", 400));

  const message = await ChatMessage.findById(messageId);
  if (!message) return next(new AppError("Message not found", 404));

  if (message.sender.toString() !== userId) {
    return next(new AppError("Not authorized to edit this message", 403));
  }

  message.content = content.trim();
  message.isEdited = true;
  message.editedAt = new Date();
  await message.save();

  /* Notify receiver via socket */
  try {
    const { getIO } = require("../socket");
    getIO()
      .to(`user_${message.receiver.toString()}`)
      .emit("message_edited", {
        messageId: message._id.toString(),
        conversationId: message.conversation.toString(),
        content: message.content,
        isEdited: true,
        editedAt: message.editedAt,
      });
  } catch (_) {}

  res.status(200).json({ status: "success", data: { message } });
});

/* ─── Delete message ──────────────────────────────────────────────────────── */
exports.deleteMessage = catchAsync(async (req, res, next) => {
  const { messageId } = req.params;
  const userId = req.user.id;

  const message = await ChatMessage.findById(messageId);
  if (!message) return next(new AppError("Message not found", 404));

  if (message.sender.toString() !== userId) {
    return next(new AppError("Not authorized to delete this message", 403));
  }

  const receiverId = message.receiver.toString();
  const conversationId = message.conversation.toString();

  await ChatMessage.findByIdAndDelete(messageId);

  /* Update conversation's lastMessage after deletion */
  const lastMsg = await ChatMessage.findOne({ conversation: conversationId }).sort("-createdAt");
  await Conversation.findByIdAndUpdate(conversationId, {
    lastMessage: lastMsg?.content || "",
    lastMessageAt: lastMsg?.createdAt || null,
  });

  /* Notify receiver via socket */
  try {
    const { getIO } = require("../socket");
    getIO()
      .to(`user_${receiverId}`)
      .emit("message_deleted", { messageId, conversationId });
  } catch (_) {}

  res.status(204).json({ status: "success", data: null });
});

/* ─── Unread count ────────────────────────────────────────────────────────── */
exports.getUnreadCount = catchAsync(async (req, res, next) => {
  if (req.user.role === "admin") {
    return res.status(200).json({ status: "success", data: { count: 0 } });
  }

  const field = req.user.role === "user" ? "unreadByPatient" : "unreadByDoctor";
  const convs = await Conversation.find(
    req.user.role === "user" ? { patient: req.user.id } : { doctor: req.user.id }
  ).select(field);

  const count = convs.reduce((sum, c) => sum + (c[field] || 0), 0);
  res.status(200).json({ status: "success", data: { count } });
});

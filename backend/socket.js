const { Server } = require("socket.io");
const jwt = require("jsonwebtoken");
const { promisify } = require("util");
const User = require("./models/UserModel");
const ChatMessage = require("./models/ChatMessageModel");
const Conversation = require("./models/ConversationModel");
const Notification = require("./models/NotificationModel");
const createNotification = require("./helpers/createNotification");

let io;

function initSocket(httpServer) {
  const origins = ["http://localhost:5000", "http://0.0.0.0:5000"];
  if (process.env.REPLIT_DEV_DOMAIN) {
    origins.push(`https://${process.env.REPLIT_DEV_DOMAIN}`);
  }
  if (process.env.REPLIT_DOMAINS) {
    process.env.REPLIT_DOMAINS.split(",").forEach((d) =>
      origins.push(`https://${d.trim()}`)
    );
  }

  io = new Server(httpServer, {
    cors: { origin: origins, credentials: true },
    transports: ["websocket", "polling"],
  });

  /* ─── Auth middleware ─────────────────────────────────────────────────────── */
  io.use(async (socket, next) => {
    try {
      let token;
      const cookieHeader = socket.handshake.headers.cookie || "";
      const match = cookieHeader.match(/(?:^|;\s*)jwt=([^;]+)/);
      if (match) token = match[1];
      if (!token) return next(new Error("Authentication required"));

      const decoded = await promisify(jwt.verify)(token, process.env.JWT_SECRET);
      const user = await User.findById(decoded.id).select("name photo role");
      if (!user) return next(new Error("User not found"));
      if (user.role === "admin") return next(new Error("Admin access denied"));

      socket.user = user;
      next();
    } catch {
      next(new Error("Authentication failed"));
    }
  });

  /* ─── Connection ──────────────────────────────────────────────────────────── */
  io.on("connection", (socket) => {
    const userId = socket.user._id.toString();

    /* Every user joins their private room — messages are routed here by userId */
    socket.join(`user_${userId}`);

    /* setup — client emits this on every connect/reconnect so the server can
     * re-join the correct room even after an auto-reconnect. We verify the
     * claimed ID against the JWT-authenticated socket.user before joining. */
    socket.on("setup", ({ userId: claimedId } = {}) => {
      if (claimedId && claimedId === userId) {
        socket.join(`user_${userId}`);
      }
    });

    /* ── send_message ─────────────────────────────────────────────────────── */
    socket.on("send_message", async ({ conversationId, content }) => {
      try {
        if (!content?.trim()) return;

        const conversation = await Conversation.findById(conversationId)
          .populate("doctor", "name photo role")
          .populate("patient", "name photo");

        if (!conversation) {
          return socket.emit("error", { message: "Conversation not found" });
        }

        const doctorId = conversation.doctor._id.toString();
        const patientId = conversation.patient._id.toString();
        const isPatient = userId === patientId;
        const isDoctor = userId === doctorId;

        if (!isPatient && !isDoctor) {
          return socket.emit("error", { message: "Not authorized" });
        }

        const receiverId = isPatient ? doctorId : patientId;
        const senderRole = isPatient ? "user" : "doctor";

        /* Persist the message */
        const message = await ChatMessage.create({
          conversation: conversationId,
          sender: userId,
          receiver: receiverId,
          senderRole,
          content: content.trim(),
        });

        /* Update conversation metadata */
        const unreadField = isPatient ? "unreadByDoctor" : "unreadByPatient";
        await Conversation.findByIdAndUpdate(conversationId, {
          lastMessage: content.trim(),
          lastMessageAt: new Date(),
          $inc: { [unreadField]: 1 },
        });

        /* Serializable payload — sender is always a plain string ID */
        const msgPayload = {
          _id: message._id.toString(),
          conversation: conversationId,
          sender: userId,
          receiver: receiverId,
          senderRole,
          content: message.content,
          isRead: false,
          createdAt: message.createdAt,
        };

        /* Echo confirmed message back to sender */
        socket.emit("message_sent", msgPayload);

        /* Deliver to receiver only */
        io.to(`user_${receiverId}`).emit("new_message", msgPayload);

        /* Invalidate receiver's conversation list so sidebar updates */
        io.to(`user_${receiverId}`).emit("conversation_updated", { conversationId });

        /* Real-time chat badge update for receiver */
        io.to(`user_${receiverId}`).emit("chat_notification", {
          conversationId,
          senderName: socket.user.name,
        });

        /* Persistent DB notification — deduped: one entry per 60 s per conversation */
        const sixtySecondsAgo = new Date(Date.now() - 60_000);
        const recent = await Notification.findOne({
          recipient: receiverId,
          conversation: conversationId,
          type: "chat-message",
          createdAt: { $gte: sixtySecondsAgo },
        });

        if (!recent) {
          const preview = content.trim().slice(0, 80);
          await createNotification({
            recipient: receiverId,
            conversation: conversationId,
            type: "chat-message",
            title: "رسالة جديدة",
            message: `${socket.user.name}: ${preview}`,
          });
        }
      } catch {
        socket.emit("error", { message: "Failed to send message" });
      }
    });

    /* ── typing indicator ─────────────────────────────────────────────────── */
    socket.on("typing", async ({ conversationId, isTyping }) => {
      try {
        const conversation = await Conversation.findById(conversationId).select(
          "doctor patient"
        );
        if (!conversation) return;

        const doctorId = conversation.doctor.toString();
        const patientId = conversation.patient.toString();

        if (userId !== doctorId && userId !== patientId) return;

        const receiverId = userId === patientId ? doctorId : patientId;

        io.to(`user_${receiverId}`).emit("typing", {
          conversationId,
          userId,
          userName: socket.user.name,
          isTyping,
        });
      } catch { }
    });

    /* ── mark_read ────────────────────────────────────────────────────────── */
    socket.on("mark_read", async ({ conversationId }) => {
      try {
        const conversation = await Conversation.findById(conversationId).select(
          "doctor patient"
        );
        if (!conversation) return;

        const doctorId = conversation.doctor.toString();
        const patientId = conversation.patient.toString();

        if (userId !== doctorId && userId !== patientId) return;

        const isPatient = userId === patientId;
        const otherPartyId = isPatient ? doctorId : patientId;

        /* Mark all messages sent to this user as read */
        await ChatMessage.updateMany(
          { conversation: conversationId, receiver: userId, isRead: false },
          { isRead: true, readAt: new Date() }
        );

        /* Reset unread counter */
        const unreadField = isPatient ? "unreadByPatient" : "unreadByDoctor";
        await Conversation.findByIdAndUpdate(conversationId, {
          [unreadField]: 0,
        });

        /* Tell the other party that their messages were read */
        io.to(`user_${otherPartyId}`).emit("messages_read", {
          conversationId,
          readBy: userId,
        });
      } catch { }
    });

    socket.on("disconnect", () => { });
  });

  return io;
}

function getIO() {
  if (!io) throw new Error("Socket.io not initialized");
  return io;
}

module.exports = { initSocket, getIO };

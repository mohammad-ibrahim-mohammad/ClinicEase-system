const Notification = require("../models/NotificationModel");
const catchAsync = require("../utils/catchAsync");

exports.getMyNotifications = catchAsync(async (req, res) => {
  const page = Math.max(Number(req.query.page) || 1, 1);
  const limit = Math.min(Number(req.query.limit) || 20, 100);
  const skip = (page - 1) * limit;

  const notifications = await Notification.find({ recipient: req.user.id })
    .sort("-createdAt")
    .skip(skip)
    .limit(limit)
    .populate({ path: "booking", select: "status price clinic", populate: { path: "clinic", select: "name" } })
    .populate({ path: "conversation", select: "_id" });

  const total = await Notification.countDocuments({ recipient: req.user.id });
  const unread = await Notification.countDocuments({ recipient: req.user.id, isRead: false });

  res.json({ status: "success", results: notifications.length, total, unread, data: notifications });
});

exports.getUnreadCount = catchAsync(async (req, res) => {
  const count = await Notification.countDocuments({ recipient: req.user.id, isRead: false });
  res.json({ status: "success", data: { count } });
});

exports.markAsRead = catchAsync(async (req, res) => {
  await Notification.findOneAndUpdate(
    { _id: req.params.id, recipient: req.user.id },
    { isRead: true }
  );
  res.json({ status: "success" });
});

exports.markAllAsRead = catchAsync(async (req, res) => {
  await Notification.updateMany({ recipient: req.user.id, isRead: false }, { isRead: true });
  res.json({ status: "success" });
});

exports.deleteAll = catchAsync(async (req, res) => {
  await Notification.deleteMany({ recipient: req.user.id });
  res.json({ status: "success" });
});

exports.deleteOne = catchAsync(async (req, res) => {
  await Notification.findOneAndDelete({ _id: req.params.id, recipient: req.user.id });
  res.status(204).json({ status: "success", data: null });
});

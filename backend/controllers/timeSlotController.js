const factory = require("./handlerFactory");
const TimeSlot = require("../models/TimeSlotModel");

exports.getDoctorId = (req, res, next) => {
  if (!req.body.clinic) req.body.clinic = req.params.clinicId;
  next();
};
exports.getAllTimeSlots = factory.getAll(TimeSlot);
exports.createTimeSlot = factory.createOne(TimeSlot);
exports.getTimeSlot = factory.getOne(TimeSlot);
exports.updateTimeSlot = factory.updateOne(TimeSlot);
exports.deleteTimeSlot = factory.deleteOne(TimeSlot);

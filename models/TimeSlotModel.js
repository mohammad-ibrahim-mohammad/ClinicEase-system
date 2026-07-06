const mongoose = require("mongoose");
const AppError = require("../utils/appError");
const catchAsync = require("../utils/catchAsync");

const timeSlotSchema = mongoose.Schema(
  {
    clinic: {
      type: mongoose.Schema.ObjectId,
      ref: "Clinic",
      required: true,
    },
    startTime: {
      type: Date,
      required: [true, "time slot must have a start date"],
    },
    endTime: {
      type: Date,
      required: [true, "time slot must have a end date"],
    },
    isBooked: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

timeSlotSchema.index({ clinic: 1, startTime: 1 }, { unique: true });

let TimeSlot;
timeSlotSchema.pre("save", async function () {
  if (this.startTime >= this.endTime)
    throw new AppError("Start time must be before end time", 400);

  const overlapping = await TimeSlot.findOne({
    clinic: this.clinic,
    _id: { $ne: this._id },
    startTime: { $lt: this.endTime },
    endTime: { $gt: this.startTime },
  });
  if (overlapping)
    throw new AppError("Time slot overlaps with existing slot", 400);
});

TimeSlot = mongoose.model("TimeSlot", timeSlotSchema);

module.exports = TimeSlot;

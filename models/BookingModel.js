const mongoose = require("mongoose");

const bookingSchema = mongoose.Schema(
  {
    clinic: {
      type: mongoose.Schema.ObjectId,
      ref: "Clinic",
      required: [true, "Booking must belong to a Clinic!"],
    },
    timeslot: {
      type: mongoose.Schema.ObjectId,
      ref: "TimeSlot",
      required: [true, "Booking must have to a TimeSlot!"],
    },
    user: {
      type: mongoose.Schema.ObjectId,
      ref: "User",
      required: [true, "Booking must belong to a User!"],
    },
    price: {
      type: Number,
      required: [true, "Booking must have a price."],
    },
    paid: {
      type: Boolean,
      default: true,
    },
    status: {
      type: String,
      enum: ["unconfirmed", "checked-in", "checked-out", "cancelled"],
      default: "unconfirmed",
    },
  },
  {
    timestamps: true,
  },
);

bookingSchema.index({ clinic: 1, timeslot: 1 }, { unique: true });

bookingSchema.pre(/^find/, function () {
  this.populate({ path: "user", select: "email name phone gender" });

  this.populate({
    path: "clinic",
    select: "name specialization",
  });

  this.populate({
    path: "timeslot",
    select: "startTime endTime",
    options: { virtuals: false },
  });
});

const Booking = mongoose.model("Booking", bookingSchema);

module.exports = Booking;

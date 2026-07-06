const mongoose = require("mongoose");

const clinicSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "a clinic must have a name"],
      trim: true,
    },
    phone: {
      type: [String],
      required: [true, "a clinic must have a phone number"],
    },
    specialization: {
      type: String,
      required: [true, "a clinic must have a specialization"],
    },
    consultationFee: {
      type: Number,
      required: [true, "a clinic must have a consultationFee"],
    },
    bio: {
      type: String,
      trim: true,
    },
    clinicAddress: {
      type: {
        type: String,
        enum: ["Point"],
        default: "Point",
      },
      coordinates: { type: [Number], default: undefined },
      address: String,
      description: String,
    },
    ratingsAverage: {
      type: Number,
      default: 4.5,
      min: 1,
      max: 5,
    },
    ratingsQuantity: {
      type: Number,
      default: 0,
    },
    imageCover: String,
    images: [String],
    isAvailable: {
      type: Boolean,
      default: true,
    },
    workingDays: {
      type: [String],
      enum: [
        "السبت",
        "الأحد",
        "الاثنين",
        "الثلاثاء",
        "الأربعاء",
        "الخميس",
        "الجمعة",
      ],
      default: [],
    },
    workingHours: {
      from: {
        type: String,
        default: "",
      },
      to: {
        type: String,
        default: "",
      },
    },
    doctors: [{ type: mongoose.Schema.ObjectId, ref: "User" }],
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

clinicSchema.index({ clinicAddress: "2dsphere" });

clinicSchema.pre(/^find/, function () {
  this.populate({ path: "doctors", select: "-__v" });
});
clinicSchema.virtual("timeSlots", {
  ref: "TimeSlot",
  foreignField: "clinic",
  localField: "_id",
});
clinicSchema.virtual("reviews", {
  ref: "Review",
  foreignField: "clinic",
  localField: "_id",
});
const Clinic = mongoose.model("Clinic", clinicSchema);

module.exports = Clinic;

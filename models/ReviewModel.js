const mongoose = require("mongoose");
const Clinic = require("./ClinicModel");

const reviewSchema = mongoose.Schema(
  {
    review: {
      type: String,
      required: true,
    },
    rating: {
      type: Number,
      required: true,
      min: [1, "a clinic must have a atleast one rating"],
      max: [5, "a clinic must have a max rating of five"],
    },
    clinic: {
      type: mongoose.Schema.ObjectId,
      ref: "Clinic",
      required: true,
    },
    user: {
      type: mongoose.Schema.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

reviewSchema.index({ clinic: 1, user: 1 }, { unique: true });

reviewSchema.pre(/^find(?!OneAnd)/, function () {
  this.populate({
    path: "user",
    select: "name email photo",
  });

  this.populate({
    path: "clinic",
    select: "name imageCover",
  });
});

reviewSchema.statics.calcAverageRatings = async function (clinicId) {
  const stats = await this.aggregate([
    {
      $match: { clinic: clinicId },
    },
    {
      $group: {
        _id: "$clinic",
        nRating: { $sum: 1 },
        avgRating: { $avg: "$rating" },
      },
    },
  ]);

  if (stats.length > 0) {
    await Clinic.findByIdAndUpdate(clinicId, {
      ratingsQuantity: stats[0].nRating,
      ratingsAverage: stats[0].avgRating,
    });
  } else {
    await Clinic.findByIdAndUpdate(clinicId, {
      ratingsQuantity: 0,
      ratingsAverage: 4.5,
    });
  }
};

// on create review
reviewSchema.post("save", function () {
  this.constructor.calcAverageRatings(this.clinic);
});

// on delete un update
reviewSchema.pre(/^findOneAnd/, async function () {
  this.r = await this.model.findOne(this.getFilter());
});
reviewSchema.post(/^findOneAnd/, async function () {
  if (this.r) this.r.constructor.calcAverageRatings(this.r.clinic);
});

const Review = mongoose.model("Review", reviewSchema);

module.exports = Review;

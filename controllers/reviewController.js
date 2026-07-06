const catchAsync = require("../utils/catchAsync");
const AppError = require("../utils/appError");
const factory = require("./handlerFactory");
const Review = require("../models/ReviewModel");
const Clinic = require("../models/ClinicModel");
const ApiFeatures = require("../utils/apiFeatures");

exports.setClinicUserIds = (req, res, next) => {
  if (!req.body.clinic) req.body.clinic = req.params.clinicId;
  if (!req.body.user) req.body.user = req.user.id;
  next();
};

/* ─── Patient: own reviews ───────────────────────────────────────────────── */
exports.getMyReviews = catchAsync(async (req, res, next) => {
  const filter = { user: req.user.id };

  const features = new ApiFeatures(Review.find(filter), req.query)
    .filter()
    .sort()
    .limitedFields()
    .pagination();

  const docs = await features.query;
  const total = await Review.countDocuments(filter);

  res.status(200).json({ status: "success", results: docs.length, total, data: docs });
});

/* ─── Patient: update own review ─────────────────────────────────────────── */
exports.updateMyReview = catchAsync(async (req, res, next) => {
  const review = await Review.findOne({ _id: req.params.id, user: req.user.id });
  if (!review) return next(new AppError("Review not found or does not belong to you", 404));

  const updated = await Review.findByIdAndUpdate(
    req.params.id,
    { rating: req.body.rating, review: req.body.review },
    { new: true, runValidators: true }
  );

  res.status(200).json({ status: "success", data: updated });
});

/* ─── Patient: delete own review ─────────────────────────────────────────── */
exports.deleteMyReview = catchAsync(async (req, res, next) => {
  const review = await Review.findOne({ _id: req.params.id, user: req.user.id });
  if (!review) return next(new AppError("Review not found or does not belong to you", 404));

  await Review.findByIdAndDelete(req.params.id);

  res.status(204).json({ status: "success", data: null });
});

/* ─── Doctor: all reviews (no clinic↔doctor link in DB) ─────────────────── */
exports.getDoctorReviews = catchAsync(async (req, res, next) => {
  const features = new ApiFeatures(Review.find({}), req.query)
    .filter()
    .sort()
    .limitedFields()
    .pagination();

  const docs = await features.query;
  const total = await Review.countDocuments({});

  res.status(200).json({ status: "success", results: docs.length, total, data: docs });
});

/* ─── Admin: clinics summary (ratings) ──────────────────────────────────── */
exports.getClinicsSummary = catchAsync(async (req, res, next) => {
  const page = Math.max(Number(req.query.page) || 1, 1);
  const limit = Math.min(Number(req.query.limit) || 20, 100);
  const skip = (page - 1) * limit;

  const clinics = await Clinic.find({})
    .select("name imageCover specialization ratingsAverage ratingsQuantity")
    .sort("-ratingsQuantity -ratingsAverage")
    .skip(skip)
    .limit(limit);

  const total = await Clinic.countDocuments({});

  res.status(200).json({ status: "success", results: clinics.length, total, data: clinics });
});

/* ─── Admin / Doctor: reviews for one clinic ────────────────────────────── */
exports.getClinicReviews = catchAsync(async (req, res, next) => {
  const { clinicId } = req.params;

  const clinic = await Clinic.findById(clinicId).select(
    "name imageCover specialization ratingsAverage ratingsQuantity"
  );
  if (!clinic) return next(new AppError("Clinic not found", 404));

  const page = Math.max(Number(req.query.page) || 1, 1);
  const limit = Math.min(Number(req.query.limit) || 20, 100);
  const skip = (page - 1) * limit;

  const reviews = await Review.find({ clinic: clinicId })
    .sort("-createdAt")
    .skip(skip)
    .limit(limit);

  const total = await Review.countDocuments({ clinic: clinicId });

  res.status(200).json({ status: "success", results: reviews.length, total, data: { clinic, reviews } });
});

/* ─── Public: reviews for one clinic (no auth required) ─────────────────── */
exports.getPublicClinicReviews = catchAsync(async (req, res, next) => {
  const { clinicId } = req.params;

  const page = Math.max(Number(req.query.page) || 1, 1);
  const limit = Math.min(Number(req.query.limit) || 30, 100);
  const skip = (page - 1) * limit;

  const reviews = await Review.find({ clinic: clinicId })
    .sort("-createdAt")
    .skip(skip)
    .limit(limit);

  const total = await Review.countDocuments({ clinic: clinicId });

  res.status(200).json({ status: "success", results: reviews.length, total, data: reviews });
});

/* ─── Admin: all reviews (flat) ─────────────────────────────────────────── */
exports.getAllReviews = factory.getAll(Review);

exports.createReview = factory.createOne(Review);
exports.getReview = factory.getOne(Review);
exports.updateReview = factory.updateOne(Review);
exports.deleteReview = factory.deleteOne(Review);

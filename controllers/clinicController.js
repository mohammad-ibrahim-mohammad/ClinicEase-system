const factory = require("./handlerFactory");
const Clinic = require("../models/ClinicModel");
const AppError = require("../utils/appError");
const catchAsync = require("../utils/catchAsync");
const multer = require("multer");
const sharp = require("sharp");

const multerStorage = multer.memoryStorage();

const multerFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image")) return cb(null, true);
  cb(new AppError("Not an image! please upload only images", 400), false);
};
const upload = multer({
  storage: multerStorage,
  fileFilter: multerFilter,
});

exports.uploadClinicImages = upload.fields([
  { name: "imageCover", maxCount: 1 },
  { name: "images", maxCount: 3 },
]);

exports.resizeClinicImages = catchAsync(async (req, res, next) => {
  // Bail out only if no files were uploaded at all (neither cover nor gallery)
  if (!req.files || (!req.files.imageCover && !req.files.images)) return next();

  // imageCover — handle independently, don't require gallery images to exist
  if (req.files.imageCover) {
    req.body.imageCover = `clinic-${req.params.id}-${Date.now()}-cover.jpeg`;
    await sharp(req.files.imageCover[0].buffer)
      .resize(2000, 1333)
      .jpeg({ quality: 90 })
      .toFile(`public/img/clinics/${req.body.imageCover}`);
  }

  // gallery images — check req.files.images (the actual uploaded files),
  // not req.body.images (which is only set by the client's text fields, not multer)
  if (req.files.images) {
    req.body.images = [];
    await Promise.all(
      req.files.images.map(async (file, i) => {
        const filename = `clinic-${req.params.id}-${Date.now()}-${i + 1}.jpeg`;

        await sharp(file.buffer)
          .resize(2000, 1333)
          .jpeg({ quality: 90 })
          .toFile(`public/img/clinics/${filename}`);

        req.body.images.push(filename);
      }),
    );
  }
  next();
});

exports.aliasTopClinics = (req, res, next) => {
  req.query.limit = "5";
  req.query.sort = "consultationFee,-ratingsAverage";
  req.query.fields = "name,consultationFee,ratingsAverage,bio,specialization";
  next();
};

exports.getClinicStatsByspecialization = catchAsync(async (req, res, next) => {
  const stats = await Clinic.aggregate([
    {
      $group: {
        _id: "$specialization",
        numClinics: { $sum: 1 },
        numRatings: { $sum: "$ratingsQuantity" },
        avgRating: { $avg: "$ratingsAverage" },
        avgFee: { $avg: "$consultationFee" },
        maxFee: { $max: "$consultationFee" },
        minFee: { $min: "$consultationFee" },
      },
    },

    {
      $sort: { avgFee: 1 },
    },
  ]);

  res.status(200).json({
    status: "success",
    data: { stats },
  });
});
exports.getClinicOverAllStats = catchAsync(async (req, res, next) => {
  const overallStats = await Clinic.aggregate([
    {
      $group: {
        _id: null,
        totalClinics: { $sum: 1 },
        totalRatings: { $sum: "$ratingsQuantity" },
        avgRating: { $avg: "$ratingsAverage" },
        avgFee: { $avg: "$consultationFee" },
        maxFee: { $max: "$consultationFee" },
        minFee: { $min: "$consultationFee" },
      },
    },
  ]);

  res.status(200).json({
    status: "success",
    data: {
      overallStats,
    },
  });
});

//tours-within/:300/center/:33.995016, 37.993227/unit/:mi
exports.getClinicsWithin = catchAsync(async (req, res, next) => {
  const { distance, latlng, unit } = req.params;
  const [lat, lng] = latlng.split(",");

  const radius = unit === "mi" ? distance / 3963.2 : distance / 6378.1;

  if (!lat || !lng)
    return next(
      new AppError(
        "Please provide latitude and longitude in the format lat,lng.",
        400,
      ),
    );

  const clincis = await Clinic.find({
    clinicAddress: { $geoWithin: { $centerSphere: [[lng, lat], radius] } },
  });

  res.status(200).json({
    status: "success",
    results: clincis.length,
    data: {
      clincis,
    },
  });
});

exports.getClinicDistances = catchAsync(async (req, res, next) => {
  const { latlng, unit } = req.params;
  const [lat, lng] = latlng.split(",");

  const multiPlier = unit === "mi" ? 0.000621371 : 0.001;

  if (!lat || !lng) {
    return next(
      new AppError(
        "Please provide latitude and longitude in the format lat,lng",
        400,
      ),
    );
  }

  const distances = await Clinic.aggregate([
    {
      $geoNear: {
        near: {
          type: "Point",
          coordinates: [lng * 1, lat * 1],
        },
        distanceField: "distances",
        distanceMultiplier: multiPlier,
      },
    },
    {
      $project: {
        distances: 1,
        name: 1,
      },
    },
  ]);

  res.status(200).json({
    status: "success",
    results: distances.length,
    data: {
      distances,
    },
  });
});
exports.getAllClinics = factory.getAll(Clinic);
exports.createClinic = factory.createOne(Clinic);
exports.updateClinic = factory.updateOne(Clinic);
exports.deleteClinic = factory.deleteOne(Clinic);
exports.getClinic = factory.getOne(Clinic, [
  {
    path: "reviews",
    select: "-__v",
  },
  {
    path: "timeSlots",
    select: "-__v",
  },
  {
    path: "doctors",
  },
]);

exports.getMyClinic = catchAsync(async (req, res, next) => {
  const clinic = await Clinic.findOne({
    doctors: req.user._id,
  });
  if (!clinic) throw new AppError("clinic not found", 404);

  res.status(200).json({
    status: "success",
    data: clinic,
  });
});

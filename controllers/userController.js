const User = require("../models/UserModel");
const catchAsync = require("../utils/catchAsync");
const factory = require("./handlerFactory");
const AppError = require("../utils/appError");
const multer = require("multer");
const sharp = require("sharp");

const multerStorage = multer.memoryStorage();

const multerFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image")) cb(null, true);
  else cb(new AppError("Not an image! please upload only images", 400), false);
};
const upload = multer({
  storage: multerStorage,
  fileFilter: multerFilter,
});
exports.uploadUserPhoto = upload.single("photo");

exports.resizeUserPhoto = async (req, res, next) => {
  if (!req.file) return next();
  req.file.filename = `user-${req.user.id}-${Date.now()}.jpeg`;
  await sharp(req.file.buffer)
    .resize(500, 500)
    .jpeg({ quality: 90 })
    .toFile(`public/img/users/${req.file.filename}`);
  next();
};

const filterObj = (obj, ...allowedFields) => {
  const newObj = {};
  Object.keys(obj).forEach((field) => {
    if (allowedFields.includes(field)) newObj[field] = obj[field];
  });
  return newObj;
};
exports.getAllUsers = factory.getAll(User);

exports.adminGetAllUsers = catchAsync(async (req, res, next) => {
  const page  = parseInt(req.query.page)  || 1;
  const limit = parseInt(req.query.limit) || 10;
  const role   = req.query.role;
  const search = req.query.search;

  const match = {};
  if (role && role !== "all") match.role = role;
  if (search) {
    match.$or = [
      { name:  { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } },
    ];
  }

  const project = {
    password: 0, passwordConfirm: 0,
    passwordResetToken: 0, passwordResetTokenExpires: 0,
    changedPasswordAt: 0,
  };

  const [docs, countArr] = await Promise.all([
    User.aggregate([
      { $match: match },
      { $sort: { createdAt: -1 } },
      { $skip: (page - 1) * limit },
      { $limit: limit },
      { $project: project },
    ]),
    User.aggregate([{ $match: match }, { $count: "total" }]),
  ]);

  res.status(200).json({
    status: "success",
    results: docs.length,
    total: countArr[0]?.total || 0,
    data: docs,
  });
});
exports.createUser = (req, res) => {
  res.status(200).json({
    status: "success",
    message: " can't signup with this route please use /signup for this action",
  });
};
exports.getUser = factory.getOne(User);
exports.deleteUser = factory.deleteOne(User);
exports.updateUser = factory.updateOne(User);

exports.updateMe = catchAsync(async (req, res, next) => {
  // 1) Craete Error if the user try to update his password
  if (req.body.password || req.body.passwordConfirm) {
    return next(
      new AppError(
        "This route is not for password updates. please use /updateMyPassword for this action",
        400,
      ),
    );
  }
  // 2) Filter out unwanted fields
  const filteredBody = filterObj(
    req.body,
    "name",
    "email",
    "phone",
    "age",
    "gender",
  );
  if (req.file) {
    filteredBody.photo = req.file.filename;
  }

  // 3) Update the user document
  const updatedUser = await User.findByIdAndUpdate(req.user.id, filteredBody, {
    returnDocument: "after",
    runValidators: true,
  });
  res.status(200).json({
    status: "success",
    data: {
      user: updatedUser,
    },
  });
});

exports.deleteMe = catchAsync(async (req, res, next) => {
  // 1) add active property to the data base
  // 2) make it false to delete user
  await User.findByIdAndUpdate(req.user.id, { active: false });

  res.status(204).json({
    status: "success",
    message: "user has been deleted successfuly",
  });
});

exports.getMe = (req, res, next) => {
  req.params.id = req.user.id;
  next();
};

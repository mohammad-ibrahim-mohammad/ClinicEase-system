const catchAsync = require("../utils/catchAsync");
const ApiFeatures = require("../utils/apiFeatures");

exports.getAll = (Model) =>
  catchAsync(async (req, res, next) => {
    // filtering
    // sorting
    // fields
    // pagination
    let filter = {};
    if (req.params.clinicId) filter = { clinic: req.params.clinicId };

    const features = new ApiFeatures(Model.find(filter), req.query)
      .filter()
      .search()
      .sort()
      .limitedFields()
      .pagination();
    const docs = await features.query;
    const total = await Model.find({
      ...filter,
      ...features.filterQuery,
    }).countDocuments();
    console.log(total, "total");
    res.status(200).json({
      status: "success",
      results: docs.length,
      total,
      data: docs,
    });
  });

exports.createOne = (Model) =>
  catchAsync(async (req, res, next) => {
    const doc = await Model.create(req.body);

    res.status(201).json({
      status: "success",
      data: doc,
    });
  });
exports.getOne = (Model, populateOptions) =>
  catchAsync(async (req, res, next) => {
    let query = Model.findById(req.params.id);
    if (populateOptions) query = query.populate(populateOptions);
    const doc = await query;
    if (!doc) {
      return res.status(404).json({
        status: "fail",
        message: "no document found with this id",
      });
    }
    res.status(200).json({
      status: "success",
      data: doc,
    });
  });
exports.updateOne = (Model) =>
  catchAsync(async (req, res, next) => {
    const doc = await Model.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!doc) {
      return res.status(404).json({
        status: "fail",
        message: "no document found with this id",
      });
    }
    res.status(200).json({
      status: "success",
      data: doc,
    });
  });
exports.deleteOne = (Model) =>
  catchAsync(async (req, res, next) => {
    const doc = await Model.findByIdAndDelete(req.params.id, req.body);

    if (!doc) {
      return res.status(404).json({
        status: "fail",
        message: "no document found with this id",
      });
    }
    res.status(204).json({
      status: "success",
      data: doc,
    });
  });

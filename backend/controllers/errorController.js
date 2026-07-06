const AppError = require("../utils/appError");

const handleCastErrorDB = (err) => {
  const message = `Invalid ${err.path} : ${err.value}.`;
  return new AppError(message, 400);
};
const handleDuplicateErrorDB = (err) => {
  const value = err.keyValue.name;
  const message = `Duplicate field value: ${value} please use another value!`;
  return new AppError(message, 400);
};
const handleValidationErrorDB = (err) => {
  const value = Object.values(err.errors).map((el) => el.message);
  const message = `Invalid input data. ${value.join(". ")}`;
  return new AppError(message, 400);
};
const handleJWTError = () =>
  new AppError("Invalid token. please login again!", 401);

const handleTokenExpiredError = () =>
  new AppError("Your token has expired! please login again.", 401);

const sendErrorDev = (err, req, res) => {
  // API
  if (req.originalUrl.startsWith("/api")) {
    return res.status(err.statusCode).json({
      status: err.status,
      stack: err.stack,
      message: err.message,
      error: err,
    });
  }
  console.error("Error", err);
  // RENDERED WEBSITE
  // return res.status(err.statusCode).render("error", {
  //   title: "something went wrong!",
  //   msg: err.message,
  // });
};
const sendErrorProd = (err, req, res) => {
  // API
  if (req.originalUrl.startsWith("/api")) {
    if (err.isOperational) {
      return res.status(err.statusCode).json({
        status: err.status,
        message: err.message,
      });
    }
    console.error("Error", err);
    return res.status(500).json({
      status: "error",
      message: "something went very wrong!",
    });
  }
  // RENDERED WEBSITE
  // if (err.isOperational) {
  //   return res.status(err.statusCode).render("error", {
  //     title: "something went wrong!",
  //     msg: err.message,
  //   });
  // }
  console.error("Error", err);

  // return res.status(err.statusCode).render("error", {
  //   title: "something went wrong!",
  //   msg: "Please try again later.",
  // });
};

module.exports = (err, req, res, next) => {
  // console.log(err.stack);
  err.statusCode = err.statusCode || 500;
  err.status = err.status || "error";

  if (process.env.NODE_ENV === "development") {
    sendErrorDev(err, req, res);
  } else if (process.env.NODE_ENV === "production") {
    let error = { ...err };
    error.message = err.message;
    if (error.name === "CastError") error = handleCastErrorDB(error);
    if (error.code === 11000) error = handleDuplicateErrorDB(error);
    if (error.name === "ValidationError")
      error = handleValidationErrorDB(error);
    if (error.name === "JsonWebTokenError") error = handleJWTError();
    if (error.name === "TokenExpiredError") error = handleTokenExpiredError();
    sendErrorProd(error, req, res);
  }
};

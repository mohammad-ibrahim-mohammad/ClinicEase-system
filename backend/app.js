const path = require("path");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const helmet = require("helmet");
const mongoSanitize = require("express-mongo-sanitize");
const xss = require("xss-clean");
const express = require("express");
const morgan = require("morgan");
const AppError = require("./utils/appError");
const globalErrorHandler = require("./controllers/errorController");
const userRouter = require("./routes/userRoutes");
const timeSlotRouter = require("./routes/timeSlotRoutes");
const reviewRouter = require("./routes/reviewRoutes");
const clinicRouter = require("./routes/clinicRoutes");
const bookingRouter = require("./routes/bookingRoutes");
const notificationRoutes = require("./routes/notificationRoutes");
const chatRouter = require("./routes/chatRoutes");
const bookingController = require("./controllers/bookingController");
const compression = require("compression");
// const qs = require("qs");

const app = express();
const allowedOrigins = [
  "http://localhost:5000",
  "http://0.0.0.0:5000",
  "http://localhost:8000",
];
if (process.env.REPLIT_DEV_DOMAIN) {
  allowedOrigins.push(`https://${process.env.REPLIT_DEV_DOMAIN}`);
}
if (process.env.REPLIT_DOMAINS) {
  process.env.REPLIT_DOMAINS.split(",").forEach((d) =>
    allowedOrigins.push(`https://${d.trim()}`),
  );
}
app.use(
  cors({
    origin: (origin, callback) => {
      if (
        !origin ||
        allowedOrigins.includes(origin) ||
        process.env.NODE_ENV === "development"
      ) {
        callback(null, true);
      } else {
        callback(new Error(`CORS blocked: ${origin}`));
      }
    },
    credentials: true,
    methods: ["GET", "POST", "PATCH", "DELETE"],
  }),
);
app.use(express.static(path.join(__dirname, "public")));
app.use("/api/img", express.static(path.join(__dirname, "public/img")));

// app.set("query parser", (str) => qs.parse(str, { allowDots: true }));
app.use(express.urlencoded({ extended: true, limit: "10kb" }));

app.post(
  "/api/v1/stripe/webhook",
  express.raw({ type: "application/json" }),
  bookingController.webhookCheckout,
);

// app.set("query parser", "extended");
app.use(express.json());
app.use(morgan("dev"));
app.use(cookieParser());

// app.use(helmet());

// app.use(mongoSanitize());
// app.use(xss());

app.use(compression());

app.use("/api/v1/notifications", notificationRoutes);
app.use("/api/v1/chats", chatRouter);
app.use("/api/v1/bookings", bookingRouter);
app.use("/api/v1/clinics", clinicRouter);
app.use("/api/v1/reviews", reviewRouter);
app.use("/api/v1/timeslots", timeSlotRouter);
app.use("/api/v1/users", userRouter);

// * contail all the url 's for all the verbs CRUD operators
app.all(/.*/, (req, res, next) => {
  next(new AppError(`can't find ${req.originalUrl} on this server`, 404));
});
app.use(globalErrorHandler);
module.exports = app;

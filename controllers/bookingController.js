const catchAsync = require("../utils/catchAsync");
const AppError = require("../utils/appError");
const Clinic = require("../models/ClinicModel");
const User = require("../models/UserModel");
const TimeSlot = require("../models/TimeSlotModel");
const factory = require("./handlerFactory");
const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);
const Booking = require("../models/BookingModel");
const createNotification = require("../helpers/createNotification");
const ApiFeatures = require("../utils/apiFeatures");

exports.getCheckoutSession = catchAsync(async (req, res, next) => {
  const clinic = await Clinic.findById(req.params.clinicId);

  if (!clinic) {
    return next(new AppError("Clinic not found", 404));
  }

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    success_url: `http://localhost:5173/success`,
    cancel_url: `${req.protocol}://${req.get("host")}/clinics/${clinic.id}`,
    customer_email: req.user.email,
    client_reference_id: req.params.clinicId,
    metadata: {
      timeslotId: req.params.timeslotId,
    },
    line_items: [
      {
        price_data: {
          currency: "usd",
          product_data: {
            name: `${clinic.name} Clinic`,
            description: clinic.bio,
            images: [
              `${req.protocol}://${req.get("host")}/img/clinics/${clinic.imageCover}`,
            ],
          },
          unit_amount: clinic.consultationFee * 100,
        },
        quantity: 1,
      },
    ],
    mode: "payment",
  });

  res.status(200).json({
    status: "success",
    session,
  });
});

const createBookingCheckout = async (session) => {
  const clinic = session.client_reference_id;
  const timeslot = session.metadata.timeslotId;
  const timeSlotObj = await TimeSlot.findOneAndUpdate(
    { _id: timeslot, isBooked: false },
    { isBooked: true },
    { new: true },
  );

  if (!timeSlotObj) {
    return;
  }
  const user = (await User.findOne({ email: session.customer_email }))._id;
  const clinicDoc = await Clinic.findById(clinic);
  const price = clinicDoc.consultationFee;
  await Booking.create({ clinic, timeslot, user, price });
};

exports.webhookCheckout = async (req, res, next) => {
  const signature = req.headers["stripe-signature"];
  let event;
  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET,
    );
  } catch (err) {
    return res.status(400).send(`Webhook error : ${err.message}`);
  }
  if (event.type === "checkout.session.completed") {
    await createBookingCheckout(event.data.object);
  }
  res.status(200).json({ received: true });
};

/* ─── Patient: own bookings ──────────────────────────────────────────────── */
exports.getMyBookings = catchAsync(async (req, res, next) => {
  const filter = { user: req.user.id };
  if (req.query.status) filter.status = req.query.status;

  const baseQuery = Booking.find(filter)
    .populate("clinic", "name imageCover specialization")
    .populate("timeslot", "startTime endTime");

  const features = new ApiFeatures(baseQuery, req.query)
    .sort()
    .limitedFields()
    .pagination();

  const docs = await features.query;
  const total = await Booking.countDocuments(filter);

  res.status(200).json({
    status: "success",
    results: docs.length,
    total,
    data: docs,
  });
});

/* ─── Patient: cancel their own booking ─────────────────────────────────── */
exports.cancelMyBooking = catchAsync(async (req, res, next) => {
  const booking = await Booking.findOne({
    _id: req.params.id,
    user: req.user.id,
  });

  if (!booking) {
    return next(
      new AppError("Booking not found or does not belong to you", 404),
    );
  }

  if (booking.status === "cancelled") {
    return next(new AppError("Booking is already cancelled", 400));
  }

  if (booking.status === "checked-out") {
    return next(new AppError("Cannot cancel a completed booking", 400));
  }

  booking.status = "cancelled";
  await booking.save();

  // Release the timeslot
  await TimeSlot.findByIdAndUpdate(booking.timeslot, { isBooked: false });

  await createNotification({
    recipient: req.user.id,
    booking: booking._id,
    type: "booking-cancelled",
    title: "تم إلغاء الحجز",
    message: "تم إلغاء حجزك بنجاح",
  });

  res.status(200).json({
    status: "success",
    data: booking,
  });
});

/* ─── Doctor: bookings for the doctor's own clinic ───────────────────────── */
exports.getDoctorBookings = catchAsync(async (req, res, next) => {
  const clinic = await Clinic.findOne({ doctors: req.user.id }).select("_id");

  if (!clinic) {
    return res.status(200).json({
      status: "success",
      results: 0,
      total: 0,
      data: [],
    });
  }

  const baseFilter = { clinic: clinic._id };
  if (req.query.status) baseFilter.status = req.query.status;

  const features = new ApiFeatures(
    Booking.find(baseFilter)
      .populate("clinic", "name imageCover specialization")
      .populate("timeslot", "startTime endTime")
      .populate("user", "name email"),
    req.query,
  )
    .sort()
    .limitedFields()
    .pagination();

  const docs = await features.query;
  const total = await Booking.countDocuments(baseFilter);

  res.status(200).json({
    status: "success",
    results: docs.length,
    total,
    data: docs,
  });
});

/* ─── Admin: bookings for a specific clinic ──────────────────────────────── */
exports.getBookingsByClinic = catchAsync(async (req, res, next) => {
  const { clinicId } = req.params;
  const baseFilter = { clinic: clinicId };
  if (req.query.status) baseFilter.status = req.query.status;

  const features = new ApiFeatures(
    Booking.find(baseFilter)
      .populate("clinic", "name imageCover specialization")
      .populate("timeslot", "startTime endTime")
      .populate("user", "name email"),
    req.query,
  )
    .sort()
    .limitedFields()
    .pagination();

  const docs = await features.query;
  const total = await Booking.countDocuments(baseFilter);

  res.status(200).json({
    status: "success",
    results: docs.length,
    total,
    data: docs,
  });
});

/* ─── Doctor / Admin: approve a pending booking ─────────────────────────── */
exports.approveBooking = catchAsync(async (req, res, next) => {
  const booking = await Booking.findById(req.params.id);

  if (!booking) return next(new AppError("Booking not found", 404));
  if (booking.status !== "unconfirmed") {
    return next(new AppError("Only unconfirmed bookings can be approved", 400));
  }

  booking.status = "checked-in";
  await booking.save();

  const populated = await Booking.findById(booking._id);

  await createNotification({
    recipient: booking.user,
    booking: booking._id,
    type: "booking-confirmed",
    title: "تم تأكيد حجزك ✅",
    message: "تم قبول حجزك بنجاح. نتطلع لرؤيتك قريباً!",
  });

  res.status(200).json({ status: "success", data: populated });
});

/* ─── Doctor / Admin: reject a pending booking ───────────────────────────── */
exports.rejectBooking = catchAsync(async (req, res, next) => {
  const booking = await Booking.findById(req.params.id);

  if (!booking) return next(new AppError("Booking not found", 404));
  if (booking.status !== "unconfirmed") {
    return next(new AppError("Only unconfirmed bookings can be rejected", 400));
  }

  booking.status = "cancelled";
  await booking.save();

  await TimeSlot.findByIdAndUpdate(booking.timeslot, { isBooked: false });

  await createNotification({
    recipient: booking.user,
    booking: booking._id,
    type: "booking-cancelled",
    title: "تم رفض الحجز",
    message: "نأسف، لم يتم قبول حجزك. يمكنك اختيار موعد آخر في أي وقت.",
  });

  const populated = await Booking.findById(booking._id);
  res.status(200).json({ status: "success", data: populated });
});

/* ─── Admin: all bookings ────────────────────────────────────────────────── */
exports.getAllBookings = factory.getAll(Booking);
exports.createBooking = factory.createOne(Booking);
exports.deleteBooking = factory.deleteOne(Booking);
exports.getBooking = factory.getOne(Booking);

exports.updateBooking = catchAsync(async (req, res, next) => {
  const booking = await Booking.findById(req.params.id);

  if (!booking) {
    return next(new AppError("Booking not found", 404));
  }

  const oldDate = booking.date;
  const oldTime = booking.time;

  const updated = await Booking.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  let message = "Booking successfully updated";
  let type = "booking-rescheduled";

  if (req.body.status === "cancelled") {
    message = "Your booking has been cancelled";
    type = "booking-cancelled";
  } else if (req.body.date !== oldDate || req.body.time !== oldTime) {
    message = "Your booking has been rescheduled";
    type = "booking-rescheduled";
  }

  await createNotification({
    recipient: booking.user,
    booking: booking._id,
    type,
    title: "Booking Update",
    message,
  });

  res.status(200).json({
    status: "success",
    data: updated,
  });
});
exports.getBookingsAfterDate = catchAsync(async (req, res, next) => {
  const date = req.query.date;

  if (!date) {
    return next(new AppError("Please provide a date", 400));
  }

  const bookings = await Booking.find({
    createdAt: {
      $gte: new Date(date),
      $lte: new Date(),
    },
  })
    .populate({
      path: "user",
      select: "name",
    })
    .populate({
      path: "clinic",
      select: "name specialization",
    });

  res.status(200).json({
    status: "success",
    results: bookings.length,
    data: bookings,
  });
});

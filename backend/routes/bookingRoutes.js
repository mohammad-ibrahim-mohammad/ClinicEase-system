const express = require("express");
const authController = require("../controllers/authController");
const bookingController = require("../controllers/bookingController");
const router = express.Router({ mergeParams: true });

router.use(authController.protect);

router.get("/bookings-after-date", bookingController.getBookingsAfterDate);

router
  .route("/checkout-session/:clinicId/:timeslotId")
  .get(bookingController.getCheckoutSession);

// Patient: their own bookings
router.get(
  "/my-bookings",
  authController.restrictTo("user"),
  bookingController.getMyBookings,
);

// Patient: cancel their own booking
router.patch(
  "/my-bookings/:id/cancel",
  authController.restrictTo("user"),
  bookingController.cancelMyBooking,
);

// Doctor: all bookings (clinic↔doctor association not in DB, so all bookings are shown)
router.get(
  "/doctor-bookings",
  authController.restrictTo("doctor"),
  bookingController.getDoctorBookings,
);

// Admin: bookings for a specific clinic
router.get(
  "/clinic/:clinicId",
  authController.restrictTo("admin"),
  bookingController.getBookingsByClinic,
);

// Admin: all bookings
router
  .route("/")
  .get(authController.restrictTo("admin"), bookingController.getAllBookings);

router.use(authController.restrictTo("admin", "doctor"));

router.patch("/:id/approve", bookingController.approveBooking);
router.patch("/:id/reject", bookingController.rejectBooking);

router
  .route("/:id")
  .get(bookingController.getBooking)
  .patch(bookingController.updateBooking)
  .delete(bookingController.deleteBooking);

module.exports = router;

const express = require("express");
const reviewRouter = require("../routes/reviewRoutes");
const timeSlotRouter = require("../routes/timeSlotRoutes");
const clinicController = require("../controllers/clinicController");
const bookingController = require("./bookingRoutes");
const authController = require("../controllers/authController");

const router = express.Router();

router.use("/:clinicId/reviews", reviewRouter);
router.use("/:clinicId/timeslots", timeSlotRouter);
router.use("/:clinicId/bookings", bookingController);

router
  .route("/myclinic")
  .get(authController.protect, clinicController.getMyClinic);
router
  .route("/top-5-clinics")
  .get(clinicController.aliasTopClinics, clinicController.getAllClinics);

router.route("/overAll-stats").get(clinicController.getClinicOverAllStats);
router
  .route("/specialization-stats")
  .get(clinicController.getClinicStatsByspecialization);

router
  .route("/clinics-within/:distance/center/:latlng/unit/:unit")
  .get(clinicController.getClinicsWithin);
router
  .route("/clinic-distances/:latlng/unit/:unit")
  .get(clinicController.getClinicDistances);
router
  .route("/")
  .get(clinicController.getAllClinics)
  .post(
    authController.protect,
    authController.restrictTo("admin", "doctor"),
    clinicController.createClinic,
  );

router
  .route("/:id")
  .get(clinicController.getClinic)
  .patch(
    authController.protect,
    authController.restrictTo("admin", "doctor"),
    clinicController.uploadClinicImages,
    clinicController.resizeClinicImages,
    clinicController.updateClinic,
  )
  .delete(
    authController.protect,
    authController.restrictTo("admin", "doctor"),
    clinicController.deleteClinic,
  );

module.exports = router;

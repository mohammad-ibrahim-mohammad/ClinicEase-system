const express = require("express");

const router = express.Router({ mergeParams: true });
const timeSlotController = require("../controllers/timeSlotController");
const authController = require("../controllers/authController");

router.use(authController.protect);

router
  .route("/")
  .get(timeSlotController.getAllTimeSlots)
  .post(
    authController.restrictTo("admin", "doctor"),
    timeSlotController.getDoctorId,
    timeSlotController.createTimeSlot,
  );

router
  .route("/:id")
  .get(timeSlotController.getTimeSlot)
  .patch(
    authController.restrictTo("admin", "doctor"),
    timeSlotController.updateTimeSlot,
  )
  .delete(
    authController.restrictTo("admin", "doctor"),
    timeSlotController.deleteTimeSlot,
  );

module.exports = router;

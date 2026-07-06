const express = require("express");
const router = express.Router({ mergeParams: true });
const reviewController = require("../controllers/reviewController");
const authController = require("../controllers/authController");

router.get("/public/:clinicId", reviewController.getPublicClinicReviews);

router.use(authController.protect);

// Patient: their own reviews
router.get("/my-reviews", authController.restrictTo("user"), reviewController.getMyReviews);

// Patient: edit / delete own review
router.patch("/my-reviews/:id", authController.restrictTo("user"), reviewController.updateMyReview);
router.delete("/my-reviews/:id", authController.restrictTo("user"), reviewController.deleteMyReview);

// Doctor: all reviews (no clinic association in DB)
router.get("/doctor-reviews", authController.restrictTo("doctor"), reviewController.getDoctorReviews);

// Admin: clinics summary (ratings per clinic)
router.get("/clinics-summary", authController.restrictTo("admin"), reviewController.getClinicsSummary);

// Admin + Doctor: reviews for a specific clinic
router.get(
  "/clinic/:clinicId",
  authController.restrictTo("admin", "doctor"),
  reviewController.getClinicReviews
);

// Admin: all reviews (flat)
router
  .route("/")
  .get(authController.restrictTo("admin"), reviewController.getAllReviews)
  .post(
    authController.restrictTo("user"),
    reviewController.setClinicUserIds,
    reviewController.createReview
  );

// Admin edit/delete any review
router
  .route("/:id")
  .get(reviewController.getReview)
  .patch(authController.restrictTo("admin"), reviewController.updateReview)
  .delete(authController.restrictTo("admin"), reviewController.deleteReview);

module.exports = router;

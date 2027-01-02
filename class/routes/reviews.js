const express = require("express");
const router = express.Router({ mergeParams: true });
const Listing = require("../../models/listing.js");
const Review = require("../../models/review.js");
const { reviewSchema } = require("../../schema.js");
const reviewController = require("../../controllers/reviews.js");
const {
  validateReview,
  wrapAsync,
  ExpressError,
  isLoggedIn,
  isReviewAuthor,
} = require("../../middleware.js");

//Post Review Route
router.post("/", isLoggedIn, validateReview, reviewController.postReview);

//Delete Review Route
router.delete(
  "/:reviewId",
  isLoggedIn,
  isReviewAuthor,
  reviewController.deleteReview,
);

module.exports = router;

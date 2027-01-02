const express = require("express");
const router = express.Router({ mergeParams: true });

//Reuire_File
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

//Post_Review_Route
router.post("/", isLoggedIn, validateReview, reviewController.postReview);

//Delete_Review_Route
router.delete(
  "/:reviewId",
  isLoggedIn,
  isReviewAuthor,
  reviewController.deleteReview,
);

module.exports = router;

const { wrapAsync } = require("../middleware");
const Listing = require("../models/listing");
const Review = require("../models/review");

module.exports.postReview = wrapAsync(async (req, res) => {
  const listing = await Listing.findById(req.params.id);
  if (!listing) {
    throw new ExpressError(404, "Listing not found");
  }
  const newReview = new Review(req.body.review);
  newReview.author = req.user._id;
  listing.reviews.push(newReview);

  await newReview.save();
  await listing.save();
  req.flash("success", "New review added!");
  res.redirect(`/listings/${listing._id}`);
});

module.exports.deleteReview = wrapAsync(async (req, res) => {
  let { id, reviewId } = req.params;
  await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
  await Review.findByIdAndDelete(reviewId);
  req.flash("delete", "Review deleted!");
  res.redirect(`/listings/${id}`);
});

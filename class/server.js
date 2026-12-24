const express = require("express");
const router = express.Router();
const Listings = require("./routes/listing.js");
const Reviews = require("./routes/reviews.js");

router.use("/listings", Listings);
router.use("/listings/:id/reviews", Reviews);

module.exports = router;

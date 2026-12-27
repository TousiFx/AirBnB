const express = require("express");
const router = express.Router();
const Listings = require("./routes/listing.js");
const Reviews = require("./routes/reviews.js");
const User = require("./routes/user.js");

router.use("/listings", Listings);
router.use("/listings/:id/reviews", Reviews);

module.exports = router;

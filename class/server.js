const express = require("express");
const router = express.Router();
const listingsRouter = require("./routes/listing.js");
const reviewsRouter = require("./routes/reviews.js");
const userRouter = require("./routes/user.js");

router.use("/listings", listingsRouter);
router.use("/listings/:id/reviews", reviewsRouter);
router.use("/", userRouter);

module.exports = router;

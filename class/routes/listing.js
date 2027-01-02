//Express
const express = require("express");
const router = express.Router();
const lisitngController = require("../../controllers/listing");
const Listing = require("../../models/listing.js");

//Utils
const {
  isLoggedIn,
  isOwner,
  validationListing,
  wrapAsync,
  ExpressError,
} = require("../../middleware.js");

router
  .route("/")
  .get(lisitngController.index)
  .post(isLoggedIn, validationListing, lisitngController.createListing);

//New Route
router.get("/new", isLoggedIn, lisitngController.newForm);

router
  .route("/:id")
  .get(lisitngController.showListing)
  .put(isLoggedIn, isOwner, validationListing, lisitngController.editListing)
  .delete(isLoggedIn, isOwner, lisitngController.deleteListing);

//Edit Route
router.get("/:id/edit", isLoggedIn, isOwner, lisitngController.renderEditForm);

module.exports = router;

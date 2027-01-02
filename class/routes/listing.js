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

//Index Route
router.get("/", lisitngController.index);

//New Route
router.get("/new", isLoggedIn, lisitngController.newForm);

//Show Route
router.get("/:id", lisitngController.showListing);

//Create Route
router.post(
  "/",
  isLoggedIn,
  validationListing,
  lisitngController.createListing,
);

//Edit Route
router.get("/:id/edit", isLoggedIn, isOwner, lisitngController.renderEditForm);

//Update Route
router.put(
  "/:id",
  isLoggedIn,
  isOwner,
  validationListing,
  lisitngController.editListing,
);

//Delete Route
router.delete("/:id", isLoggedIn, isOwner, lisitngController.deleteListing);

module.exports = router;

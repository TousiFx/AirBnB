const Listing = require("../models/listing");
const { wrapAsync } = require("../middleware");

module.exports.index = wrapAsync(async (req, res) => {
  const allListings = await Listing.find({});
  res.render("listings/index.ejs", { allListings });
});

module.exports.newForm = (req, res) => {
  console.log(req.user);

  res.render("listings/new.ejs");
};

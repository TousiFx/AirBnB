const listing = require("../class/routes/listing");
const { wrapAsync } = require("../middleware");
module.exports.index = wrapAsync(async (req, res) => {
  const allListings = await Listing.find({});
  res.render("listings/index.ejs", { allListings });
});

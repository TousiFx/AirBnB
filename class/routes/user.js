const express = require("express");
const router = express.Router();
const User = require("../../models/user.js");
const wrapAsync = require("../../utils/wrapAsync.js");
router.get("/signup", (req, res) => {
  res.render("./users/signup.ejs");
});

router.post("./signup", async (req, res) => {
  let { username, email, password } = req.body;
});
module.exports = router;

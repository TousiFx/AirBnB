const express = require("express");
const router = express.Router();
const User = require("../../models/user.js");
const wrapAsync = require("../../utils/wrapAsync.js");
router.get("/signup", (req, res) => {
  res.render("./users/signup.ejs");
});

router.post(
  "/signup",
  wrapAsync(async (req, res) => {
    try {
      let { username, email, password } = req.body;
      const newUser = new User({
        username,
        email,
      });
      const registerUser = await User.register(newUser, password);
      console.log(registerUser);
      req.flash("success", "welcome to Travel&tours");
      res.redirect("/listings");
    } catch (e) {
      if (e.code === 11000 && e.keyPattern?.email) {
        req.flash("error", "This email is already registered.");
      } else {
        req.flash("error", e.message);
      }
      res.redirect("/signup");
    }
  }),
);
module.exports = router;

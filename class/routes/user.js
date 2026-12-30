const express = require("express");
const router = express.Router();
const passport = require("passport");

const User = require("../../models/user.js");
const wrapAsync = require("../../utils/wrapAsync.js");
const { saveRedirectUrl } = require("../../middleware.js");

router.get("/signup", (req, res) => {
  res.render("./users/signup.ejs");
});

router.post(
  "/signup",
  wrapAsync(async (req, res, next) => {
    try {
      let { username, email, password } = req.body;
      const newUser = new User({
        username,
        email,
      });
      const registerUser = await User.register(newUser, password);
      console.log(registerUser);
      req.login(registerUser, (err) => {
        if (err) {
          return next(err);
        }
        req.flash("success", "welcome to Travel&tours");
        res.redirect("/listings");
      });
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
router.get("/login", (req, res) => {
  res.render("./users/login.ejs");
});
router.post(
  "/login",
  saveRedirectUrl,
  passport.authenticate("local", {
    failureRedirect: "/login",
    failureFlash: true,
  }),
  (req, res) => {
    req.flash("success", "Welcome back to T&T");
    let redirectUrl = res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);
  },
);

router.get("/logout", (req, res, next) => {
  req.logout((err) => {
    if (err) {
      return next(err);
    }
    req.flash("success", "you have successful logout");
    res.redirect("/listings");
  });
});
module.exports = router;

const express = require("express");
const router = express.Router();
const passport = require("passport");

const User = require("../../models/user.js");
const { saveRedirectUrl, wrapAsync } = require("../../middleware.js");
const userController = require("../../controllers/user.js");

router.get("/signup", (req, res) => {
  res.render("./users/signup.ejs");
});

router.post("/signup", userController.signUp);

router.get("/login", userController.renderLoginForm);
router.post(
  "/login",
  saveRedirectUrl,
  passport.authenticate("local", {
    failureRedirect: "/login",
    failureFlash: true,
  }),
  userController.loggingAuthentication,
);

router.get("/logout", userController.logOut);
module.exports = router;

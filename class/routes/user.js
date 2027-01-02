const express = require("express");
const router = express.Router();
const passport = require("passport");

const User = require("../../models/user.js");
const { saveRedirectUrl, wrapAsync } = require("../../middleware.js");
const userController = require("../../controllers/user.js");

router
  .route("/signup")
  .get((req, res) => {
    res.render("./users/signup.ejs");
  })
  .post(userController.signUp);

router
  .route("/login")
  .get(userController.renderLoginForm)
  .post(
    saveRedirectUrl,
    passport.authenticate("local", {
      failureRedirect: "/login",
      failureFlash: true,
    }),
    userController.loggingAuthentication,
  );

router.get("/logout", userController.logOut);
module.exports = router;

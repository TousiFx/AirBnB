const { wrapAsync } = require("../middleware");
const User = require("../models/user");
module.exports.signUp = wrapAsync(async (req, res, next) => {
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
      req.flash("success", "Welcome to Travel&tours");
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
});

module.exports.renderLoginForm = (req, res) => {
  res.render("./users/login.ejs");
};

module.exports.loggingAuthentication = (req, res) => {
  req.flash("success", "Welcome back to T&T");
  let redirectUrl = res.locals.redirectUrl || "/listings";
  res.redirect(redirectUrl);
};

module.exports.logOut = (req, res, next) => {
  req.logout((err) => {
    if (err) {
      return next(err);
    }
    req.flash("success", "You have successful logout");
    res.redirect("/listings");
  });
};

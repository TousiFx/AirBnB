const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const cookieParser = require("cookie-parser");
const flash = require("connect-flash");
const session = require("express-session");
const LocalStrategy = require("passport-local");
const passport = require("passport");

const ExpressError = require("./utils/ExpressError.js");
const serverRoutes = require("./class/server.js");
const User = require("./models/user.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/Travel";
//main connection
main()
  .then(() => {
    console.log("connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}
//Engine
app.engine("ejs", ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "/public")));
app.use(cookieParser("secretcode"));

app.get("/", (req, res) => {
  res.send("Hi, I am root");
});

const sessionOption = {
  secret: "mysupersecretstring",
  resave: false,
  saveUninitialized: true,
  cookie: {
    expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    maxAge: 7 * 24 * 60 * 60 * 1000,
    httpOnly: true,
  },
};
app.use(session(sessionOption));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req, res, next) => {
  res.locals.success = req.flash("success");
  res.locals.deleteMsg = req.flash("delete");
  res.locals.error = req.flash("error");
  res.locals.currUser = req.user;
  next();
});

//Listing route
app.use("/", serverRoutes);

//Fake user

// app.get("/demouser", async (req, res, next) => {
//   try {
//     let fakeUser1 = new User({
//       email: "student01@gmail.com",
//       username: "student01",
//     });
//     let regiterUser = await User.register(fakeUser1, "helloworld1");
//     res.send(regiterUser);
//   } catch (err) {
//     next(err);
//   }
// });

//error Route
app.use((req, res, next) => {
  next(new ExpressError(404, "Page Not Found"));
});
app.use((err, req, res, next) => {
  let { statusCode = 500, message = "Something went wrong" } = err;

  if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid listing ID";
  } else if (err.name === "ValidationError") {
    statusCode = 400;
  }
  res.status(statusCode).render("listings/error.ejs", { message });
});

app.listen(8080, () => {
  console.log("server is listening to port 8080");
});

const express = require("express");
const app = express();
const session = require("express-session");
const flash = require("connect-flash");
const path = require("path");
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

const sessionOption = {
  secret: "mysupersecretstring",
  resave: false,
  saveUninitialized: true,
};
app.use(session(sessionOption));
app.use(flash());

app.get("/register", (req, res) => {
  let { name = "anonymous" } = req.query;
  req.flash("success", "user successful register");
  console.log(req.session);
  res.send(`Welcome ${name} to register page`);
});
app.get("/test", (req, res) => {
  res.send("test successful!");
});

app.get("/reqcount", (req, res) => {
  if (req.session.count) {
    req.session.count++;
  } else {
    req.session.count = 1;
  }

  res.send(`You send a request ${req.session.count} time`);
});
app.listen(3000, () => {
  console.log("server is connected successfully");
});

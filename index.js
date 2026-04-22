// index.js
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const session = require("express-session");
const multer = require("multer");
const upload = multer({ dest: "public/uploads/" });

const Employee = require("./models/employee");
const User = require("./models/user");
const { isAuthenticated } = require("./middleware/authMiddleware");

const app = express();
const MONGO_URL = "mongodb://127.0.0.1:27017/employeeDB";

mongoose.connect(MONGO_URL).then(() => console.log("✅ MongoDB Connected"));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

app.use(session({
  secret: "secretkey123",
  resave: false,
  saveUninitialized: true
}));

app.use((req, res, next) => {
  res.locals.userId = req.session.userId;
  next();
});

app.get("/", (req, res) => res.redirect("/login"));

// Auth Routes
app.get("/register", (req, res) => res.render("auth/register"));
app.post("/register", async (req, res) => {
  const { username, password } = req.body;
  const user = new User({ username, password });
  await user.save();
  req.session.userId = user._id;
  res.redirect("/employees");
});

app.get("/login", (req, res) => res.render("auth/login"));
app.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  if (user && await user.comparePassword(password)) {
    req.session.userId = user._id;
    return res.redirect("/employees");
  }
  res.redirect("/login");
});

app.post("/logout", (req, res) => {
  req.session.destroy();
  res.redirect("/login");
});

// Employee CRUD
app.get("/employees", isAuthenticated, async (req, res) => {
  const employees = await Employee.find({});
  res.render("employees/index", { employees });
});

app.get("/employees/new", isAuthenticated, (req, res) => {
  res.render("employees/new");
});

app.post("/employees", isAuthenticated, upload.single("image"), async (req, res) => {
  const { name, email, role } = req.body.employee;
  const image = req.file ? `/uploads/${req.file.filename}` : "/uploads/default.png";
  await Employee.create({ name, email, role, image });
  res.redirect("/employees");
});

app.get("/employees/:id/edit", isAuthenticated, async (req, res) => {
  const employee = await Employee.findById(req.params.id);
  res.render("employees/edit", { employee });
});

app.put("/employees/:id", isAuthenticated, upload.single("image"), async (req, res) => {
  const { name, email, role } = req.body.employee;
  const update = { name, email, role };
  if (req.file) update.image = `/uploads/${req.file.filename}`;
  await Employee.findByIdAndUpdate(req.params.id, update);
  res.redirect("/employees");
});

app.delete("/employees/:id", isAuthenticated, async (req, res) => {
  await Employee.findByIdAndDelete(req.params.id);
  res.redirect("/employees");
});

app.listen(8080, () => console.log("🚀 Server running on http://localhost:8080"));



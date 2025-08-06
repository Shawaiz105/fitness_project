const mongoose = require("mongoose");
const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const multer = require("multer");
const createError = require("http-errors"); // Importing createError module
require("dotenv/config.js");
const jwt = require("jsonwebtoken");
const userdata = require("./Models/signup.js");
const workoutdata = require("./Models/workout.js");
const memberdata = require("./Models/member.js");
const contactdata = require("./Models/contact.js");
const dietdata = require("./Models/diet.js");
const dailydietdata = require("./Models/dailydiet.js");
const pricingdata = require("./Models/pricing.js");
const expertdata = require("./Models/expert.js");
const bmidata = require("./Models/bmi.js");

mongoose.connect(
  "mongodb://127.0.0.1:27017/?directConnection=true&serverSelectionTimeoutMS=2000&appName=mongosh+2.2.4"
);

const app = express();
app.use(express.json());
app.use(cors());

const verifyToken = async (req, res, next) => {
  try {
    if (!req.headers.authorization) {
      return next(createError(401, "You are not authenticated!"));
    }

    const token = req.headers.authorization.split(" ")[1];

    if (!token) return next(createError(401, "You are not authenticated"));

    const decode = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decode;
    return next();
  } catch (err) {
    next(err);
  }
};

// Error handling middleware
app.use((err, req, res, next) => {
  console.error("Authentication Error:", err.message);
  res.status(err.status || 500).json({ error: err.message });
});

// Signup Insert
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "../public/images/");
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now();
    cb(null, uniqueSuffix + "-" + file.originalname);
  },
});
const upload = multer({ storage: storage });

app.post("/signup", upload.single("file"), async (req, res) => {
  try {
    const { name, email, pass, number, address, starttime, endtime } = req.body;
    const imagename = req.file.filename;
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(pass, salt);
    const user = new userdata({
      name,
      email,
      pass: hashedPassword,
      number,
      address,
      starttime,
      endtime,
      file: imagename,
    });
    await user.save();
    res.status(201).json({ message: "User created successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

app.post("/addtrainer", upload.single("profile"), (req, res) => {
  const { name, details } = req.body;
  const imagename = req.file.filename;

  const expert = new expertdata({
    name,
    details,
    profile: imagename,
  });

  expert.save();
  console.log(expert);
});

app.post("/login", async (req, res) => {
  try {
    const { email, pass } = req.body;
    const user = await userdata.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }
    const isPasswordValid = await bcrypt.compare(pass, user.pass);
    if (!isPasswordValid) {
      return res.status(400).json({ message: "Invalid email or password" });
    }
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });
    res.json({ token });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
});


app.post("/logout", (req, res) => {
  // Perform any necessary cleanup or session invalidation here
  res.status(200).json({ message: "User logged out successfully" });
});

app.post("/contact", (req, res) => {
  contactdata.create(req.body).then((mydatauser) => res.json(mydatauser));
});
app.post("/addmember", (req, res) => {
  memberdata.create(req.body).then((mydatauser) => res.json(mydatauser));
});
app.post("/addpricing", (req, res) => {
  pricingdata.create(req.body).then((mydatauser) => res.json(mydatauser));
});
app.get("/memberdetails", (req, res) => {
  memberdata
    .find()
    .then((userrecord) => res.json(userrecord))
    .catch((err) => res.json(err));
});
app.get("/expertdata", (req, res) => {
  expertdata
    .find()
    .then((userrecord) => res.json(userrecord))
    .catch((err) => res.json(err));
});
app.get("/pricingdetails", (req, res) => {
  pricingdata
    .find()
    .then((userrecord) => res.json(userrecord))
    .catch((err) => res.json(err));
});

app.get("/seeworkout", (req, res) => {
  workoutdata
    .find()
    .then((workoutrecord) => res.json(workoutrecord))
    .catch((err) => res.json(err));
});

app.get("/signupdetails", (req, res) => {
  userdata
    .find()
    .then((userrecord) => res.json(userrecord))
    .catch((err) => res.json(err));
});

app.get("/dietdetails", (req, res) => {
  dietdata
    .find()
    .then((userrecord) => res.json(userrecord))
    .catch((err) => res.json(err));
});

app.post("/workout", (req, res) => {
  workoutdata.create(req.body).then((mydatauser) => res.json(mydatauser));
});

app.post("/adddailydiet", (req, res) => {
  dailydietdata.create(req.body).then((mydailydiet) => res.json(mydailydiet));
});
app.post("/diet", (req, res) => {
  dietdata.create(req.body).then((mydatauser) => res.json(mydatauser));
});

app.post("/calculatebmi", (req, res) => {
  bmidata.create(req.body).then((mybmi) => res.json(mybmi));
});

app.get("/bmidata", (req, res) => {
  bmidata
    .find()
    .then((userrecord) => res.json(userrecord))
    .catch((err) => res.json(err));
});

app.delete("/bmidelete/:id", (req, res) => {
  const id = req.params.id;
  bmidata.findByIdAndDelete({ _id: id }).then((bmidata) => res.json(bmidata));
});
app.get("/dailydietdetails", (req, res) => {
  dailydietdata
    .find()
    .then((userrecord) => res.json(userrecord))
    .catch((err) => res.json(err));
});
app.delete("/deleted/:id", (req, res) => {
  const id = req.params.id;
  dailydietdata
    .findByIdAndDelete({ _id: id })
    .then((bmidata) => res.json(bmidata));
});

app.get("/admin", verifyToken, (req, res) => {
jwt.sign()
  res.send("Admin Dashboard");
});

app.listen(4000, () => {
  console.log("Server is running");
});

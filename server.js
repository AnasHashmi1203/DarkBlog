const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// ===== MongoDB Atlas Connection =====
mongoose.connect("mongodb+srv://anashashmi1203_db_user:A%28nas%292010H17%40%40%40@1stdata.utw6y5z.mongodb.net/", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.log(err));

// ===== User Schema =====
const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String
});
const User = mongoose.model("User", UserSchema);

// ===== Serve index.html =====
app.use(express.static(path.join(__dirname)));

// ===== Signup API =====
app.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;
  const userExist = await User.findOne({ email });
  if (userExist) {
    return res.json({ message: "User already exists" });
  }
  const newUser = new User({ name, email, password });
  await newUser.save();
  res.json({ message: "Signup successful" });
});

// ===== Login API =====
app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email, password });
  if (!user) {
    return res.json({ message: "Invalid Credentials" });
  }
  res.json({ message: "Login successful" });
});

// ===== Start Server =====
app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});
app.get("/me/:email", async (req, res) => {
  const user = await User.findOne({ email: req.params.email });
  if (!user) return res.json({ message: "User not found" });
  res.json(user);
});

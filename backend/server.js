const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const jwt = require("jsonwebtoken");

require("dotenv").config();

const app = express();



app.use(cors());
app.use(express.json());



app.use((req, res, next) => {
  console.log("Request:", req.method, req.url);
  next();
});



mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/codexa")
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));



const authRoutes = require("./routes/auth");
const problemRoutes = require("./routes/problems");


app.use("/api/auth", authRoutes);
app.use("/api/problems", problemRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/problems", problemRoutes);



function authMiddleware(req, res, next) {
  const token = req.headers["authorization"];

  if (!token) {
    return res.status(401).json({ msg: "No token provided" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret123");
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ msg: "Invalid token" });
  }
}



app.get("/", (req, res) => {
  res.send("Backend working 🚀");
});



app.get("/api/profile", authMiddleware, (req, res) => {
  res.json({
    message: "Protected route accessed",
    user: req.user
  });
});


const port = process.env.PORT || 5000;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const patientRoutes = require("./routes/patientRoutes");
const cors = require("cors");

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

// connect database
connectDB();

// routes
app.use("/patients", patientRoutes);

app.get("/", (req, res) => {
  res.send("Hospital Management API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
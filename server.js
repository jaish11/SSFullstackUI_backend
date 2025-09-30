const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const languageRoutes = require("./routes/languageRoutes");
const countryRoutes = require("./routes/countryRoutes");
const stateRoutes = require("./routes/stateRoutes");
const districtRoutes = require("./routes/districtRoutes");
const customerRoutes = require("./routes/customerRoutes");
const studentRoutes = require("./routes/studentRoutes");
const employeeRoutes = require("./routes/employeeRoutes");

const path = require("path");

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

connectDB();

app.use("/api/languages", languageRoutes);
app.use("/api/countries", countryRoutes);
app.use("/api/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/api/states", stateRoutes);
app.use("/api/districts", districtRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/employees", employeeRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);

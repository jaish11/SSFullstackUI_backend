const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  mobile: { type: String, required: true },
  countryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Country",
    required: true,
  },
  stateId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "State",
    required: true,
  },
  districtId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "District",
    required: true,
  },
  gender: { type: String, enum: ["Male", "Female", "Other"], required: true },
  languages: [{ type: mongoose.Schema.Types.ObjectId, ref: "Language" }], // multiple langs
});

module.exports = mongoose.model("Employee", employeeSchema);

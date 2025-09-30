const mongoose = require("mongoose");

const countrySchema = new mongoose.Schema({
  countryId: { type: Number, unique: true },
  name: { type: String, required: true },
  image: { type: String },
});

module.exports = mongoose.model("Country", countrySchema);

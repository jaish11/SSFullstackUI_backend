const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  mobile: { type: String, required: true },
  image: { type: String }, // stores filename
});

module.exports = mongoose.model("Customer", customerSchema);

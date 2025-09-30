const mongoose = require("mongoose");

const districtSchema = new mongoose.Schema({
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
  name: { type: String, required: true },
});

districtSchema.index({ stateId: 1, name: 1 }, { unique: true });

module.exports = mongoose.model("District", districtSchema);

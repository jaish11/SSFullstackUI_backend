const District = require("../models/District");

// Get all districts with country and state populated
exports.getDistricts = async (req, res) => {
  try {
    const districts = await District.find()
      .populate("countryId", "name")
      .populate("stateId", "name");
    res.json(districts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get district by ID
exports.getDistrictById = async (req, res) => {
  try {
    const district = await District.findById(req.params.id)
      .populate("countryId", "name")
      .populate("stateId", "name");
    if (!district)
      return res.status(404).json({ message: "District not found" });
    res.json(district);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Add new distri

// exports.addDistrict = async (req, res) => {
//   try {
//     const { countryId, stateId, name } = req.body;

//     if (!countryId || !stateId || !name) {
//       return res.status(400).json({ message: "All fields are required" });
//     }

//     const newDistrict = new District({ countryId, stateId, name });
//     const savedDistrict = await newDistrict.save();

//     // Use populate separately
//     await savedDistrict.populate("countryId", "name");
//     await savedDistrict.populate("stateId", "name");

//     res.status(201).json(savedDistrict);
//   } catch (err) {
//     console.error("Error adding district:", err.message);
//     res.status(500).json({ error: err.message });
//   }
// };

exports.addDistrict = async (req, res) => {
  try {
    const { countryId, stateId, name } = req.body;

    const existing = await District.findOne({ stateId, name });
    if (existing)
      return res
        .status(400)
        .json({ message: "District already exists for this state" });

    const newDistrict = new District({ countryId, stateId, name });
    const savedDistrict = await newDistrict.save();

    await savedDistrict.populate([
      { path: "countryId", select: "name" },
      { path: "stateId", select: "name" },
    ]);

    res.status(201).json(savedDistrict);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
// Update district
exports.updateDistrict = async (req, res) => {
  try {
    const { countryId, stateId, name } = req.body;
    const updatedDistrict = await District.findByIdAndUpdate(
      req.params.id,
      { countryId, stateId, name },
      { new: true }
    )
      .populate("countryId", "name")
      .populate("stateId", "name");

    if (!updatedDistrict)
      return res.status(404).json({ message: "District not found" });
    res.json(updatedDistrict);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete district
exports.deleteDistrict = async (req, res) => {
  try {
    const deletedDistrict = await District.findByIdAndDelete(req.params.id);
    if (!deletedDistrict)
      return res.status(404).json({ message: "District not found" });
    res.json({ message: "District deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

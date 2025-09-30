const Country = require("../models/Country");

// Get all countries
exports.getCountries = async (req, res) => {
  try {
    const countries = await Country.find();
    res.json(countries);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get by ID
exports.getCountryById = async (req, res) => {
  try {
    const country = await Country.findById(req.params.id);
    if (!country) return res.status(404).json({ message: "Country not found" });
    res.json(country);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Add new country
exports.addCountry = async (req, res) => {
  try {
    const { name } = req.body;
    const image = req.file ? req.file.filename : null;

    const lastCountry = await Country.findOne().sort({ countryId: -1 });
    const countryId = lastCountry ? lastCountry.countryId + 1 : 1;

    const newCountry = new Country({ countryId, name, image });
    await newCountry.save();

    res.status(201).json(newCountry);
  } catch (err) {
    console.error("Error adding country:", err.message);
    res.status(500).json({ error: err.message });
  }
};

// Update country
exports.updateCountry = async (req, res) => {
  try {
    const { name } = req.body;
    const updateData = { name };

    if (req.file) {
      updateData.image = req.file.filename;
    }

    const updatedCountry = await Country.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    if (!updatedCountry)
      return res.status(404).json({ message: "Country not found" });

    res.json(updatedCountry);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Delete country
exports.deleteCountry = async (req, res) => {
  try {
    const deletedCountry = await Country.findByIdAndDelete(req.params.id);
    if (!deletedCountry)
      return res.status(404).json({ message: "Country not found" });
    res.json({ message: "Country deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

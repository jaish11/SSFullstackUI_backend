const Language = require("../models/Language");

// Get all languages
exports.getLanguages = async (req, res) => {
  try {
    const languages = await Language.find();
    res.json(languages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get language by ID
exports.getLanguageById = async (req, res) => {
  try {
    const language = await Language.findById(req.params.id);
    if (!language)
      return res.status(404).json({ message: "Language not found" });
    res.json(language);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Add new language
exports.addLanguage = async (req, res) => {
  try {
    const { name } = req.body;
    const newLanguage = new Language({ name });
    await newLanguage.save();
    res.status(201).json(newLanguage);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Update language
exports.updateLanguage = async (req, res) => {
  try {
    const { name } = req.body;
    const updatedLang = await Language.findByIdAndUpdate(
      req.params.id,
      { name },
      { new: true }
    );
    if (!updatedLang)
      return res.status(404).json({ message: "Language not found" });
    res.json(updatedLang);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Delete language
exports.deleteLanguage = async (req, res) => {
  try {
    const deletedLang = await Language.findByIdAndDelete(req.params.id);
    if (!deletedLang)
      return res.status(404).json({ message: "Language not found" });
    res.json({ message: "Language deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

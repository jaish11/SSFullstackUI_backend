const State = require("../models/State");

// Get all states
exports.getStates = async (req, res) => {
  try {
    const states = await State.find().populate("countryId", "name");
    res.json(states);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get state by ID
exports.getStateById = async (req, res) => {
  try {
    const state = await State.findById(req.params.id).populate(
      "countryId",
      "name"
    );
    if (!state) return res.status(404).json({ message: "State not found" });
    res.json(state);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Add new state
// exports.addState = async (req, res) => {
//   try {
//     const { countryId, name } = req.body;
//     const newState = new State({ countryId, name });
//     await newState.save();
//     res.status(201).json(newState);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };
exports.addState = async (req, res) => {
  try {
    const { countryId, name } = req.body;

    const existing = await State.findOne({ countryId, name });
    if (existing)
      return res
        .status(400)
        .json({ message: "State already exists for this country" });

    const newState = new State({ countryId, name });
    await newState.save();

    res.status(201).json(newState);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update state
exports.updateState = async (req, res) => {
  try {
    const { countryId, name } = req.body;
    const updatedState = await State.findByIdAndUpdate(
      req.params.id,
      { countryId, name },
      { new: true }
    );
    if (!updatedState)
      return res.status(404).json({ message: "State not found" });
    res.json(updatedState);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Delete state
exports.deleteState = async (req, res) => {
  try {
    const deletedState = await State.findByIdAndDelete(req.params.id);
    if (!deletedState)
      return res.status(404).json({ message: "State not found" });
    res.json({ message: "State deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

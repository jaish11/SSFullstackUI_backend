const Employee = require("../models/Employee");

// Get all employees
exports.getEmployees = async (req, res) => {
  try {
    const employees = await Employee.find()
      .populate("countryId", "name")
      .populate("stateId", "name")
      .populate("districtId", "name")
      .populate("languages", "name");
    res.json(employees);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Add new employee
exports.addEmployee = async (req, res) => {
  try {
    const {
      name,
      email,
      mobile,
      countryId,
      stateId,
      districtId,
      gender,
      languages,
    } = req.body;

    const existing = await Employee.findOne({ email });
    if (existing)
      return res.status(400).json({ message: "Email already exists" });

    const employee = new Employee({
      name,
      email,
      mobile,
      countryId,
      stateId,
      districtId,
      gender,
      languages,
    });
    await employee.save();
    const saved = await employee.populate([
      { path: "countryId", select: "name" },
      { path: "stateId", select: "name" },
      { path: "districtId", select: "name" },
      { path: "languages", select: "name" },
    ]);
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update employee
exports.updateEmployee = async (req, res) => {
  try {
    const {
      name,
      email,
      mobile,
      countryId,
      stateId,
      districtId,
      gender,
      languages,
    } = req.body;

    const updated = await Employee.findByIdAndUpdate(
      req.params.id,
      {
        name,
        email,
        mobile,
        countryId,
        stateId,
        districtId,
        gender,
        languages,
      },
      { new: true }
    )
      .populate("countryId", "name")
      .populate("stateId", "name")
      .populate("districtId", "name")
      .populate("languages", "name");

    if (!updated)
      return res.status(404).json({ message: "Employee not found" });

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete employee
exports.deleteEmployee = async (req, res) => {
  try {
    const deleted = await Employee.findByIdAndDelete(req.params.id);
    if (!deleted)
      return res.status(404).json({ message: "Employee not found" });

    res.json({ message: "Employee deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

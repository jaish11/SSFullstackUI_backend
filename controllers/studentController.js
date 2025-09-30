const Student = require("../models/Student");

// Get all students
exports.getStudents = async (req, res) => {
  try {
    const students = await Student.find()
      .populate("countryId", "name")
      .populate("stateId", "name")
      .populate("districtId", "name");
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Add new student
exports.addStudent = async (req, res) => {
  try {
    const { name, email, mobile, countryId, stateId, districtId, gender } =
      req.body;

    const existing = await Student.findOne({ email });
    if (existing)
      return res.status(400).json({ message: "Email already exists" });

    const student = new Student({
      name,
      email,
      mobile,
      countryId,
      stateId,
      districtId,
      gender,
    });
    await student.save();
    const savedStudent = await student.populate([
      { path: "countryId", select: "name" },
      { path: "stateId", select: "name" },
      { path: "districtId", select: "name" },
    ]);

    res.status(201).json(savedStudent);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update student
exports.updateStudent = async (req, res) => {
  try {
    const { name, email, mobile, countryId, stateId, districtId, gender } =
      req.body;
    const updatedStudent = await Student.findByIdAndUpdate(
      req.params.id,
      { name, email, mobile, countryId, stateId, districtId, gender },
      { new: true }
    )
      .populate("countryId", "name")
      .populate("stateId", "name")
      .populate("districtId", "name");

    if (!updatedStudent)
      return res.status(404).json({ message: "Student not found" });

    res.json(updatedStudent);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete student
exports.deleteStudent = async (req, res) => {
  try {
    const deletedStudent = await Student.findByIdAndDelete(req.params.id);
    if (!deletedStudent)
      return res.status(404).json({ message: "Student not found" });

    res.json({ message: "Student deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Search students
exports.searchStudents = async (req, res) => {
  try {
    const { name, email, mobile, countryId, stateId, districtId } = req.query;

    // Build dynamic filter
    // Build dynamic filter
    const filter = {};
    if (name) filter.name = { $regex: name, $options: "i" };
    if (email) filter.email = { $regex: email, $options: "i" };
    if (mobile) filter.mobile = { $regex: mobile, $options: "i" };
    if (countryId) filter.countryId = countryId;
    if (stateId) filter.stateId = stateId;
    if (districtId) filter.districtId = districtId;

    const students = await Student.find(filter)
      .populate("countryId", "name")
      .populate("stateId", "name")
      .populate("districtId", "name");

    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

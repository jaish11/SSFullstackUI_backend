const Customer = require("../models/Customer");

// Get all customers
exports.getCustomers = async (req, res) => {
  try {
    const customers = await Customer.find();
    res.json(customers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Add new customer
exports.addCustomer = async (req, res) => {
  try {
    const { name, email, mobile } = req.body;
    const image = req.file ? req.file.filename : null;

    const existing = await Customer.findOne({ email });
    if (existing)
      return res.status(400).json({ message: "Email already exists" });

    const newCustomer = new Customer({ name, email, mobile, image });
    await newCustomer.save();

    res.status(201).json(newCustomer);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateCustomer = async (req, res) => {
  try {
    const { name, email, mobile } = req.body;
    const customer = await Customer.findById(req.params.id);
    if (!customer)
      return res.status(404).json({ message: "Customer not found" });

    customer.name = name || customer.name;
    customer.email = email || customer.email;
    customer.mobile = mobile || customer.mobile;
    if (req.file) customer.image = req.file.filename;

    await customer.save();
    res.json(customer);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete customer
exports.deleteCustomer = async (req, res) => {
  try {
    const customer = await Customer.findByIdAndDelete(req.params.id);
    if (!customer)
      return res.status(404).json({ message: "Customer not found" });
    res.json({ message: "Customer deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

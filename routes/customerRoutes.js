const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const {
  getCustomers,
  addCustomer,
  updateCustomer,
  deleteCustomer,
} = require("../controllers/customerController");

router.get("/", getCustomers);
router.post("/", upload.single("image"), addCustomer);
router.put("/:id", upload.single("image"), updateCustomer);
router.delete("/:id", deleteCustomer);

module.exports = router;

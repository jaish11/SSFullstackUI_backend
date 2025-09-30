const express = require("express");
const router = express.Router();
const {
  getDistricts,
  getDistrictById,
  addDistrict,
  updateDistrict,
  deleteDistrict,
} = require("../controllers/districtController");

router.get("/", getDistricts);
router.get("/:id", getDistrictById);
router.post("/", addDistrict);
router.put("/:id", updateDistrict);
router.delete("/:id", deleteDistrict);

module.exports = router;

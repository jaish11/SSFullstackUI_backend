const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload"); // your multer middleware
const {
  getCountries,
  getCountryById,
  addCountry,
  updateCountry,
  deleteCountry,
} = require("../controllers/countryController");

router.get("/", getCountries);
router.get("/:id", getCountryById);
router.post("/", upload.single("image"), addCountry);
router.put("/:id", upload.single("image"), updateCountry);
router.delete("/:id", deleteCountry);

module.exports = router;

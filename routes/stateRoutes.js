const express = require("express");
const router = express.Router();
const {
  getStates,
  getStateById,
  addState,
  updateState,
  deleteState,
} = require("../controllers/stateController");

router.get("/", getStates);
router.get("/:id", getStateById);
router.post("/", addState);
router.put("/:id", updateState);
router.delete("/:id", deleteState);

module.exports = router;

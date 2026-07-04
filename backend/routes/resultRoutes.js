const express = require("express");
const router = express.Router();
const {
  createResult,
  getResults,
  deleteResult,
  clearResults,
} = require("../controllers/resultController");
const { adminProtect, protect } = require("../middleware/authMiddleware");

router.get("/", getResults);
router.post("/", createResult);
router.delete("/clear-all", adminProtect, clearResults);
router.delete("/:id", adminProtect, deleteResult);

module.exports = router;
const express = require("express");
const router = express.Router();
const {
  createExam,
  getExams,
  getExamById,
  updateExam,
  deleteExam,
} = require("../controllers/examController");
const { adminProtect } = require("../middleware/authMiddleware");

router.get("/", getExams);
router.get("/:id", getExamById);
router.post("/", adminProtect, createExam);
router.put("/:id", adminProtect, updateExam);
router.delete("/:id", adminProtect, deleteExam);

module.exports = router;
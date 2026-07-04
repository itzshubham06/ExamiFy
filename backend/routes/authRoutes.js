const express = require("express");

const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const {
    registerStudent,
    loginStudent,
    getStudentProfile,
    loginAdmin,
} = require("../controllers/authController");

router.post("/register", registerStudent);

router.post("/login", loginStudent);
router.get( "/profile", protect, getStudentProfile);

router.post("/admin/login", loginAdmin);
module.exports = router;
const express = require("express");

const router = express.Router();
const upload=require("../config/upload");

const {

    createStudent,

    getStudents,

    getStudentById,

    updateStudent,

    deleteStudent,

    deleteMultipleStudents,

    updateStudentStatus,

    getStudentStatistics,

    exportStudents,

    importStudentsCSV,

    importStudentsExcel,

} = require("../controllers/studentController");

router.post("/", createStudent);

router.get("/", getStudents);

router.get("/statistics",getStudentStatistics);

router.patch("/status",updateStudentStatus);

router.delete("/bulk-delete",deleteMultipleStudents);

router.get("/export",exportStudents);

router.post("/import/csv",upload.single("file"),importStudentsCSV);

router.post("/import/excel",upload.single("file"),importStudentsExcel);

router.get("/:id", getStudentById);

router.put("/:id", updateStudent);

router.delete("/:id", deleteStudent);

module.exports = router;
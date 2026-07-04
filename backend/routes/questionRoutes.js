const express = require("express");

const router = express.Router();
const {

    createQuestion,

    getQuestions,

    getQuestionById,

    updateQuestion,

    deleteQuestion,

    bulkDeleteQuestions,

    getQuestionStatistics,

    exportQuestions,

    importQuestionsCSV,

    importQuestionsExcel,

} = require("../controllers/questionController");
const upload = require("../config/upload");
const {

    adminProtect,

} = require("../middleware/authMiddleware");

// Create Question

router.post(
    "/",
    adminProtect,
    createQuestion
);

// Get All Questions

router.get(
    "/",
    adminProtect,
    getQuestions
);
router.get(
    "/statistics",
    adminProtect,
    getQuestionStatistics
);

router.delete(
    "/bulk-delete",
    adminProtect,
    bulkDeleteQuestions
);
router.get(
    "/export",
    adminProtect,
    exportQuestions
);

router.post(
    "/import/csv",
    adminProtect,
    upload.single("file"),
    importQuestionsCSV
);

router.post(
    "/import/excel",
    adminProtect,
    upload.single("file"),
    importQuestionsExcel
);



// Get Question By ID

router.get(
    "/:id",
    adminProtect,
    getQuestionById
);
router.put(
    "/:id",
    adminProtect,
    updateQuestion
);

router.delete("/:id", adminProtect, deleteQuestion);
module.exports = router;    
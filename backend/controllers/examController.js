const Exam = require("../models/Exam");

// Create Exam
const createExam = async (req, res) => {
  try {
    const {
      examName,
      subject,
      semester,
      branch,
      duration,
      passingMarks,
      questionIds,
      published,
      status,
      startDate,
      endDate,
    } = req.body;

    if (!examName || !subject || !semester || !branch || !duration || !passingMarks) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields.",
      });
    }

    const exam = await Exam.create({
      examName,
      subject,
      semester: typeof semester === 'string' ? Number(semester.replace(/\D/g, "")) : Number(semester),
      branch,
      duration: Number(duration),
      passingMarks: Number(passingMarks),
      questionIds: questionIds || [],
      published: published || false,
      status: status || "Draft",
      startDate,
      endDate,
    });

    res.status(201).json({
      success: true,
      message: "Exam created successfully",
      exam,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Exams
const getExams = async (req, res) => {
  try {
    const { branch, semester, published, status } = req.query;
    const query = {};

    if (branch) query.branch = branch;
    if (semester) query.semester = Number(semester);
    if (published !== undefined) query.published = published === "true";
    if (status) query.status = status;

    const exams = await Exam.find(query).populate("questionIds");

    res.status(200).json({
      success: true,
      exams,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Exam By ID
const getExamById = async (req, res) => {
  try {
    const exam = await Exam.findById(req.params.id).populate("questionIds");
    if (!exam) {
      return res.status(404).json({
        success: false,
        message: "Exam not found",
      });
    }
    res.status(200).json({
      success: true,
      exam,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Exam
const updateExam = async (req, res) => {
  try {
    const exam = await Exam.findById(req.params.id);
    if (!exam) {
      return res.status(404).json({
        success: false,
        message: "Exam not found",
      });
    }

    const {
      examName,
      subject,
      semester,
      branch,
      duration,
      passingMarks,
      questionIds,
      published,
      status,
      startDate,
      endDate,
    } = req.body;

    if (examName) exam.examName = examName;
    if (subject) exam.subject = subject;
    if (semester) exam.semester = typeof semester === 'string' ? Number(semester.replace(/\D/g, "")) : Number(semester);
    if (branch) exam.branch = branch;
    if (duration) exam.duration = Number(duration);
    if (passingMarks) exam.passingMarks = Number(passingMarks);
    if (questionIds) {
      exam.questionIds = questionIds;
      exam.totalQuestions = questionIds.length;
    }
    if (published !== undefined) exam.published = published;
    if (status) exam.status = status;
    if (startDate !== undefined) exam.startDate = startDate;
    if (endDate !== undefined) exam.endDate = endDate;

    const updatedExam = await exam.save();
    res.status(200).json({
      success: true,
      message: "Exam updated successfully",
      exam: updatedExam,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Exam
const deleteExam = async (req, res) => {
  try {
    const exam = await Exam.findById(req.params.id);
    if (!exam) {
      return res.status(404).json({
        success: false,
        message: "Exam not found",
      });
    }
    await exam.deleteOne();
    res.status(200).json({
      success: true,
      message: "Exam deleted successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createExam,
  getExams,
  getExamById,
  updateExam,
  deleteExam,
};

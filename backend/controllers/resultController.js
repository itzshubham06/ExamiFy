const Result = require("../models/Result");
const Student = require("../models/Student");

// Create Result (Save Attempt)
const createResult = async (req, res) => {
  try {
    const {
      studentId,
      rollNumber,
      studentName,
      branch,
      semester,
      subject,
      examName,
      examDate,
      duration,
      timeTaken,
      totalQuestions,
      attempted,
      correct,
      wrong,
      unanswered,
      marksObtained,
      totalMarks,
      percentage,
      grade,
      status,
    } = req.body;

    // Validate
    if (
      !rollNumber ||
      !studentName ||
      !branch ||
      !semester ||
      !subject ||
      !examName ||
      !totalQuestions ||
      marksObtained === undefined ||
      totalMarks === undefined ||
      !status
    ) {
      return res.status(400).json({
        success: false,
        message: "Missing required result fields.",
      });
    }

    // Resolve student ID
    let linkedStudentId = studentId || req.student?._id;
    if (!linkedStudentId) {
      const studentObj = await Student.findOne({ rollNumber });
      if (studentObj) {
        linkedStudentId = studentObj._id;
      } else {
        // Create student on the fly if not exists
        const generatedEmail = `${rollNumber}@college.edu`;
        const tempStudent = await Student.create({
          name: studentName,
          email: generatedEmail,
          password: "placeholderPasswordHashed",
          rollNumber,
          department: branch,
          semester: typeof semester === 'string' ? Number(semester.replace(/\D/g, "")) : Number(semester),
          phone: "0000000000",
        });
        linkedStudentId = tempStudent._id;
      }
    }

    const result = await Result.create({
      student: linkedStudentId,
      studentName,
      rollNumber,
      branch,
      semester: typeof semester === 'string' ? Number(semester.replace(/\D/g, "")) : Number(semester),
      subject,
      examName,
      examDate: examDate || new Date().toLocaleDateString(),
      duration: String(duration),
      timeTaken: timeTaken || "00:00:00",
      totalQuestions: Number(totalQuestions),
      attempted: Number(attempted || 0),
      correct: Number(correct || 0),
      wrong: Number(wrong || 0),
      unanswered: Number(unanswered || 0),
      marksObtained: Number(marksObtained),
      totalMarks: Number(totalMarks),
      percentage: Number(percentage || 0),
      grade: grade || "N/A",
      status: status.toUpperCase(),
    });

    res.status(201).json({
      success: true,
      message: "Result saved successfully",
      result,
    });
  } catch (error) {
    console.error("Save result error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Results (Optionally filter by student)
const getResults = async (req, res) => {
  try {
    const { rollNumber, studentId } = req.query;
    const query = {};

    if (rollNumber) query.rollNumber = rollNumber;
    if (studentId) query.student = studentId;

    const results = await Result.find(query).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      results,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Result
const deleteResult = async (req, res) => {
  try {
    const result = await Result.findById(req.params.id);
    if (!result) {
      return res.status(404).json({
        success: false,
        message: "Result record not found",
      });
    }
    await result.deleteOne();
    res.status(200).json({
      success: true,
      message: "Result record deleted",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Clear All Results
const clearResults = async (req, res) => {
  try {
    await Result.deleteMany({});
    res.status(200).json({
      success: true,
      message: "All results cleared successfully",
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
  createResult,
  getResults,
  deleteResult,
  clearResults,
};

import api from "../services/api";

const STORAGE_KEY = "collegeExams";

/**
 * Get all exams from backend
 */
export const getExams = async () => {
  try {
    const response = await api.get("/exams");
    return (response.data.exams || []).map((e) => ({
      ...e,
      id: e._id || e.id,
    }));
  } catch (error) {
    console.error("Error loading exams:", error);
    return [];
  }
};

/**
 * Add new exam to backend
 */
export const addExam = async (exam) => {
  try {
    const semNumber = typeof exam.semester === 'string' ? Number(exam.semester.replace(/\D/g, "")) : Number(exam.semester);
    const response = await api.post("/exams", {
      examName: exam.examName,
      subject: exam.subject,
      semester: isNaN(semNumber) ? 1 : semNumber,
      branch: exam.branch,
      duration: Number(exam.duration),
      passingMarks: Number(exam.passingMarks),
      questionIds: exam.questionIds || [],
      published: exam.published || false,
      status: exam.status || "Draft",
      startDate: exam.startDate,
      endDate: exam.endDate,
    });
    return response.data.exam;
  } catch (error) {
    console.error("Error saving exam:", error);
    throw error;
  }
};

/**
 * Update exam on backend
 */
export const updateExam = async (updatedExam) => {
  try {
    const id = updatedExam.id || updatedExam._id;
    const semNumber = typeof updatedExam.semester === 'string' ? Number(updatedExam.semester.replace(/\D/g, "")) : Number(updatedExam.semester);
    const response = await api.put(`/exams/${id}`, {
      examName: updatedExam.examName,
      subject: updatedExam.subject,
      semester: isNaN(semNumber) ? 1 : semNumber,
      branch: updatedExam.branch,
      duration: Number(updatedExam.duration),
      passingMarks: Number(updatedExam.passingMarks),
      questionIds: updatedExam.questionIds,
      published: updatedExam.published,
      status: updatedExam.status,
      startDate: updatedExam.startDate,
      endDate: updatedExam.endDate,
    });
    return response.data.exam;
  } catch (error) {
    console.error("Error updating exam:", error);
    throw error;
  }
};

/**
 * Delete exam from backend
 */
export const deleteExam = async (id) => {
  try {
    await api.delete(`/exams/${id}`);
  } catch (error) {
    console.error("Error deleting exam:", error);
    throw error;
  }
};

/**
 * Get exam by ID from backend
 */
export const getExamById = async (id) => {
  try {
    const response = await api.get(`/exams/${id}`);
    const exam = response.data.exam;
    if (exam) {
      exam.id = exam._id || exam.id;
    }
    return exam;
  } catch (error) {
    console.error("Error fetching exam:", error);
    return null;
  }
};

/**
 * Publish Exam
 */
export const publishExam = async (id) => {
  try {
    await api.put(`/exams/${id}`, {
      published: true,
      status: "Published",
    });
  } catch (error) {
    console.error("Error publishing exam:", error);
  }
};

/**
 * Unpublish Exam
 */
export const unpublishExam = async (id) => {
  try {
    await api.put(`/exams/${id}`, {
      published: false,
      status: "Draft",
    });
  } catch (error) {
    console.error("Error unpublishing exam:", error);
  }
};

/**
 * Get exams assigned to a student
 */
export const getStudentExams = async (student) => {
  if (!student) return [];
  try {
    const response = await api.get("/exams", {
      params: {
        branch: student.branch || student.department,
        semester: student.semester,
        status: "Active",
      },
    });
    return (response.data.exams || []).map((e) => ({
      ...e,
      id: e._id || e.id,
    }));
  } catch (error) {
    console.error("Error getting student exams:", error);
    return [];
  }
};

/**
 * Save selected exam to localStorage
 */
export const saveSelectedExam = (exam) => {
  localStorage.setItem(
    "selectedExam",
    JSON.stringify(exam)
  );
};

/**
 * Get selected exam from localStorage
 */
export const getSelectedExam = () => {
  const exam = localStorage.getItem(
    "selectedExam"
  );
  return exam ? JSON.parse(exam) : null;
};

/**
 * Remove selected exam
 */
export const clearSelectedExam = () => {
  localStorage.removeItem("selectedExam");
};

/**
 * Reset all exams (Local fallback)
 */
export const resetExams = () => {
  localStorage.removeItem(STORAGE_KEY);
};

// ===============================
// Assign Questions To Exam
// ===============================

export const assignQuestionsToExam = async (examId, questionIds) => {
  try {
    await api.put(`/exams/${examId}`, {
      questionIds,
    });
  } catch (error) {
    console.error("Error assigning questions:", error);
    throw error;
  }
};

export const getAssignedQuestionIds = async (examId) => {
  try {
    const exam = await getExamById(examId);
    return (exam?.questionIds || []).map((q) => q._id || q);
  } catch (error) {
    console.error("Error loading assigned questions:", error);
    return [];
  }
};
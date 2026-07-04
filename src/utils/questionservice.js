import api from "../services/api";

/**
 * Get all questions from the backend API
 */
export const getAllQuestions = async () => {
  try {
    const response = await api.get("/questions", { params: { limit: 1000 } });
    return (response.data.questions || []).map((q) => ({
      ...q,
      id: q._id || q.id,
    }));
  } catch (error) {
    console.error("Error fetching all questions:", error);
    return [];
  }
};

/**
 * Get questions by IDs from the backend API
 */
export const getQuestionsByIds = async (questionIds = []) => {
  try {
    const questions = await getAllQuestions();
    return questions.filter((question) =>
      questionIds.includes(question.id) || questionIds.includes(question._id)
    );
  } catch (error) {
    console.error("Error fetching questions by IDs:", error);
    return [];
  }
};

/**
 * Get questions by subject and difficulty from the backend API
 */
export const getExamQuestions = async (subject, difficulty, count = 20) => {
  try {
    const response = await api.get("/questions", {
      params: {
        subject,
        difficulty,
        limit: count,
      },
    });
    return (response.data.questions || []).map((q) => ({
      ...q,
      id: q._id || q.id,
    }));
  } catch (error) {
    console.error("Error fetching exam questions:", error);
    return [];
  }
};
// ============================================
// Question Storage Utility
// Engineering College Online Examination System
// ============================================

const STORAGE_KEY = "questionBank";

/**
 * Get all questions
 */
export const getQuestions = () => {
  try {
    const questions = localStorage.getItem(STORAGE_KEY);

    return questions ? JSON.parse(questions) : [];
  } catch (error) {
    console.error("Error loading questions:", error);
    return [];
  }
};

/**
 * Save all questions
 */
export const saveQuestions = (questions) => {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(questions)
    );
  } catch (error) {
    console.error("Error saving questions:", error);
  }
};

/**
 * Add new question
 */
export const addQuestion = (question) => {
  const questions = getQuestions();

  const newQuestion = {
    id: Date.now(),
    ...question,
    createdAt: new Date().toLocaleString(),
  };

  questions.push(newQuestion);

  saveQuestions(questions);

  return newQuestion;
};

/**
 * Update question
 */
export const updateQuestion = (updatedQuestion) => {

  const questions = getQuestions();

  const updatedQuestions = questions.map((question) =>
    question.id === updatedQuestion.id
      ? {
          ...updatedQuestion,
          updatedAt: new Date().toLocaleString(),
        }
      : question
  );

  saveQuestions(updatedQuestions);

  return updatedQuestions;
};

/**
 * Delete question
 */
export const deleteQuestion = (id) => {

  const questions = getQuestions();

  const updatedQuestions = questions.filter(
    (question) => question.id !== id
  );

  saveQuestions(updatedQuestions);

  return updatedQuestions;
};

/**
 * Get question by ID
 */
export const getQuestionById = (id) => {

  const questions = getQuestions();

  return (
    questions.find(
      (question) => question.id === id
    ) || null
  );
};

/**
 * Search questions
 */
export const searchQuestions = (keyword) => {

  const questions = getQuestions();

  return questions.filter((question) =>
    question.question
      .toLowerCase()
      .includes(keyword.toLowerCase())
  );
};

/**
 * Filter by Subject
 */
export const filterBySubject = (subject) => {

  const questions = getQuestions();

  if (subject === "All") return questions;

  return questions.filter(
    (question) => question.subject === subject
  );
};

/**
 * Filter by Difficulty
 */
export const filterByDifficulty = (difficulty) => {

  const questions = getQuestions();

  if (difficulty === "All") return questions;

  return questions.filter(
    (question) =>
      question.difficulty === difficulty
  );
};

/**
 * Filter by Semester
 */
export const filterBySemester = (semester) => {

  const questions = getQuestions();

  if (semester === "All") return questions;

  return questions.filter(
    (question) =>
      question.semester === semester
  );
};

/**
 * Reset Question Bank
 */
export const resetQuestions = () => {

  localStorage.removeItem(STORAGE_KEY);

};
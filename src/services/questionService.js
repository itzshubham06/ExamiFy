import api from "./api";

// Get Questions
export const getQuestions = (params) =>
    api.get("/questions", { params });

// Get Question By ID
export const getQuestionById = (id) =>
    api.get(`/questions/${id}`);

// Create Question
export const createQuestion = (data) =>
    api.post("/questions", data);

// Update Question
export const updateQuestion = (id, data) =>
    api.put(`/questions/${id}`, data);

// Delete Question
export const deleteQuestion = (id) =>
    api.delete(`/questions/${id}`);

// Bulk Delete
export const bulkDeleteQuestions = (questionIds) =>
    api.delete("/questions/bulk-delete", {
        data: { questionIds }
    });

// Statistics
export const getQuestionStatistics = () =>
    api.get("/questions/statistics");

// Export CSV
export const exportQuestions = () =>
    api.get("/questions/export", {
        responseType: "blob"
    });

// Import CSV
export const importCSV = (formData) =>
    api.post("/questions/import/csv", formData);

// Import Excel
export const importExcel = (formData) =>
    api.post("/questions/import/excel", formData);

export const getExamQuestions = (params) =>
    api.get("/questions", {
        params,
    });
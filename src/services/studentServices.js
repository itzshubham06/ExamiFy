import api from "./api";

export const getStudents = (params) =>
    api.get("/students", { params });

export const getStudentById = (id) =>
    api.get(`/students/${id}`);

export const createStudent = (student) =>
    api.post("/students", student);

export const updateStudent = (id, student) =>
    api.put(`/students/${id}`, student);

export const deleteStudent = (id) =>
    api.delete(`/students/${id}`);

export const bulkDeleteStudents = (studentIds) =>
    api.delete("/students/bulk-delete", {
        data: { studentIds },
    });

export const updateStudentStatus = (studentIds, status) =>
    api.patch("/students/status", {
        studentIds,
        status,
    });

export const exportStudents = () =>
    api.get("/students/export", {
        responseType: "blob",
    });

export const importCSV = (formData) =>
    api.post("/students/import/csv", formData);

export const importExcel = (formData) =>
    api.post("/students/import/excel", formData);

export const getStudentStatistics = () =>
    api.get("/students/statistics");
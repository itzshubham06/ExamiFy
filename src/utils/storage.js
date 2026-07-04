import api from "../services/api";

// ===============================
// Save Data
// ===============================

export const saveData = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

// ===============================
// Get Data
// ===============================

export const getData = (key) => {
  const data = localStorage.getItem(key);

  return data ? JSON.parse(data) : null;
};

// ===============================
// Remove Data
// ===============================

export const removeData = (key) => {
  localStorage.removeItem(key);
};

// ===============================
// Clear Storage
// ===============================

export const clearStorage = () => {
  localStorage.clear();
};

// ===============================
// Save Result History
// ===============================

export const saveResultHistory = async (result) => {
  try {
    const response = await api.post("/results", result);
    return response.data.result;
  } catch (error) {
    console.error("Error saving result history:", error);
    throw error;
  }
};

// ===============================
// Get Result History
// ===============================

export const getResultHistory = async () => {
  try {
    const response = await api.get("/results");
    return (response.data.results || []).map((r) => ({
      ...r,
      id: r._id || r.id,
    }));
  } catch (error) {
    console.error("Error getting result history:", error);
    return [];
  }
};
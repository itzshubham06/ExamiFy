import api from "../services/api";

// ========================================
// Default Admin Credentials
// ========================================

const ADMIN = {
  username: "admin",
  password: "admin123",
};

// ========================================
// Login
// ========================================

export const adminLogin = async (username, password) => {
  try {
    const email = username.includes("@") ? username : "admin@college.com";
    const response = await api.post("/auth/admin/login", {
      email,
      password,
    });

    if (response.data.success) {
      const { token, admin } = response.data;
      localStorage.setItem("token", token);

      const adminSession = {
        username: admin.name,
        role: "Administrator",
        loginTime: new Date().toLocaleString(),
      };

      localStorage.setItem(
        "adminSession",
        JSON.stringify(adminSession)
      );

      return {
        success: true,
        admin: adminSession,
      };
    }
    return {
      success: false,
      message: response.data.message || "Invalid credentials",
    };
  } catch (error) {
    console.error("Admin login error:", error);
    return {
      success: false,
      message: error.response?.data?.message || "Login server error",
    };
  }
};

// ========================================
// Logout
// ========================================

export const adminLogout = () => {

  localStorage.removeItem("adminSession");

};

// ========================================
// Check Login
// ========================================

export const isAdminLoggedIn = () => {

  return localStorage.getItem("adminSession") !== null;

};

// ========================================
// Current Admin
// ========================================

export const getAdmin = () => {

  const admin =
    localStorage.getItem("adminSession");

  return admin ? JSON.parse(admin) : null;

};
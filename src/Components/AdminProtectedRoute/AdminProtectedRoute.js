import React from "react";
import { Navigate } from "react-router-dom";
import { getAdmin } from "../../utils/adminAuth";

function AdminProtectedRoute({ children }) {

  const admin = getAdmin();

  if (!admin || admin.role !== "Administrator") {
    return <Navigate to="/admin-login" replace />;
  }

  return children;
}

export default AdminProtectedRoute;
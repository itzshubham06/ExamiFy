import React from "react";
import { useNavigate } from "react-router-dom";
import LoginForm from "../../Components/LoginForm/LoginForm";
import "./Login.css";

import api from "../../services/api";

function Login() {
  const navigate = useNavigate();

  // This function receives student data from LoginForm
  const handleLogin = async (student) => {
    try {
      const response = await api.post("/auth/login", {
        name: student.name,
        rollNo: student.rollNo,
        branch: student.branch,
        semester: student.semester,
        password: student.password,
      });

      if (response.data.success) {
        const { token, student: loggedStudent } = response.data;
        
        // Save JWT token
        localStorage.setItem("token", token);

        // Save student details with compatibility fields
        const studentSession = {
          id: loggedStudent.id,
          name: loggedStudent.name,
          rollNumber: loggedStudent.rollNumber,
          rollNo: loggedStudent.rollNumber,
          branch: loggedStudent.department,
          department: loggedStudent.department,
          semester: loggedStudent.semester,
        };

        localStorage.setItem(
          "loggedInStudent",
          JSON.stringify(studentSession)
        );

        localStorage.setItem(
          "isLoggedIn",
          JSON.stringify(true)
        );

        alert("Login Successful!");
        navigate("/dashboard");
      } else {
        alert(response.data.message || "Login Failed");
      }
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Login Error occurred!");
    }
  };

  return (
    <div className="login-page">
      <div className="overlay">
        <LoginForm onLogin={handleLogin} />
      </div>
    </div>
  );
}

export default Login;
import React, { useState } from "react";
import {
  FaUserGraduate,
  FaIdCard,
  FaCodeBranch,
  FaLock,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";
import "./LoginForm.css";

function LoginForm({ onLogin }) {
  const [student, setStudent] = useState({
    name: "",
    rollNo: "",
    branch: "",
    semester: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
    if (
      student.name.trim() === "" ||
      student.rollNo.trim() === "" ||
      student.branch === "" ||
      student.semester === "" ||
      student.password.trim() === ""
    ) {
      alert("Please fill in all fields.");
      return;
    }

    // Send data to parent component
    onLogin(student);
  };

  return (
    <div className="login-container">

      <div className="login-card">

        <div className="login-header">

          <FaUserGraduate className="student-icon" />

          <h2>Student Login</h2>

          <p>
            Engineering College Online Examination System
          </p>

        </div>

        <form onSubmit={handleSubmit}>

          {/* Student Name */}

          <div className="input-group">

            <FaUserGraduate className="input-icon" />

            <input
              type="text"
              name="name"
              placeholder="Student Name"
              value={student.name}
              onChange={handleChange}
            />

          </div>

          {/* Roll Number */}

          <div className="input-group">

            <FaIdCard className="input-icon" />

            <input
              type="text"
              name="rollNo"
              placeholder="Roll Number"
              value={student.rollNo}
              onChange={handleChange}
            />

          </div>

          {/* Branch */}

          <div className="input-group">

            <FaCodeBranch className="input-icon" />

            <select
              name="branch"
              value={student.branch}
              onChange={handleChange}
            >
              <option value="">Select Branch</option>

              <option>Computer Science</option>

              <option>Information Technology</option>

              <option>Electronics</option>

              <option>Mechanical</option>

              <option>Civil</option>

              <option>Electrical</option>

            </select>

          </div>

          {/* Semester */}

          <div className="input-group">

            <select
              name="semester"
              value={student.semester}
              onChange={handleChange}
            >
              <option value="">Select Semester</option>

              <option>Semester 1</option>
              <option>Semester 2</option>
              <option>Semester 3</option>
              <option>Semester 4</option>
              <option>Semester 5</option>
              <option>Semester 6</option>
              <option>Semester 7</option>
              <option>Semester 8</option>

            </select>

          </div>

          {/* Password */}

          <div className="input-group password-group">

            <FaLock className="input-icon" />

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={student.password}
              onChange={handleChange}
            />

            <span
              className="password-toggle"
              onClick={() =>
                setShowPassword(!showPassword)
              }
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>

          </div>

          <button className="login-btn" type="submit">
            Login
          </button>

        </form>

      </div>

    </div>
  );
}

export default LoginForm;
import React from "react";
import { Link } from "react-router-dom";
import {
  FaGraduationCap,
  FaHome,
  FaSignInAlt,
  FaUserGraduate,
  FaUserShield,
  FaSun,
  FaMoon,
} from "react-icons/fa";

import "./Navbar.css";

function Navbar({ theme, toggleTheme }) {
  return (
    <nav className="navbar">

      <div className="logo">

        <FaGraduationCap className="logo-icon" />

        <div>
          <h2>Engineering College</h2>
          <span>Online Examination System</span>
        </div>

      </div>

      <ul className="nav-links">

        <li>
          <Link to="/">
            <FaHome />
            Home
          </Link>
        </li>

        <li>
          <Link to="/login">
            <FaSignInAlt />
            Student Login
          </Link>
        </li>

        <li>
          <Link to="/dashboard">
            <FaUserGraduate />
            Dashboard
          </Link>
        </li>

        <li>
          <Link to="/AdminLogin">
            <FaUserShield />
            AdminLogin
          </Link>
        </li>

        <li>
          <button className="theme-toggle-btn" onClick={toggleTheme} aria-label="Toggle Theme">
            {theme === "light" ? <FaMoon className="theme-icon moon" /> : <FaSun className="theme-icon sun" />}
          </button>
        </li>

      </ul>

    </nav>
  );
}

export default Navbar;
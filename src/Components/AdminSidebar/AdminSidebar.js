import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

import {
  FaBars,
  FaTimes,
  FaHome,
  FaBook,
  FaQuestionCircle,
  FaClipboardList,
  FaChartPie,
  FaCog,
  FaSignOutAlt,
  FaUserShield,
} from "react-icons/fa";

import {
  adminLogout,
  getAdmin,
} from "../../utils/adminAuth";

import "./AdminSidebar.css";

function AdminSidebar() {

  const navigate = useNavigate();

  const admin = getAdmin();

  const [collapsed, setCollapsed] =
    useState(false);

  const logout = () => {

    adminLogout();

    navigate("/admin-login");

  };

  return (

    <aside
      className={
        collapsed
          ? "sidebar collapsed"
          : "sidebar"
      }
    >

      <div className="sidebar-top">

        <div className="logo">

          <FaUserShield />

          {!collapsed && (
            <span>Exam Admin</span>
          )}

        </div>

        <button
          className="toggle-btn"
          onClick={() =>
            setCollapsed(!collapsed)
          }
        >
          {collapsed
            ? <FaBars />
            : <FaTimes />}
        </button>

      </div>

      {!collapsed && admin && (

        <div className="admin-profile">

          <div className="avatar">

            {admin.username.charAt(0).toUpperCase()}

          </div>

          <h3>{admin.username}</h3>

          <p>Administrator</p>

        </div>

      )}

      <nav>

        <NavLink
          to="/admin"
          end
          className={({ isActive }) =>
            isActive
              ? "menu active"
              : "menu"
          }
        >
          <FaHome />
          {!collapsed && <span>Dashboard</span>}
        </NavLink>

        <NavLink
          to="/admin/exams"
          className={({ isActive }) =>
            isActive
              ? "menu active"
              : "menu"
          }
        >
          <FaBook />
          {!collapsed && <span>Exams</span>}
        </NavLink>

        <NavLink
          to="/admin/questions"
          className={({ isActive }) =>
            isActive
              ? "menu active"
              : "menu"
          }
        >
          <FaQuestionCircle />
          {!collapsed && (
            <span>Questions</span>
          )}
        </NavLink>

        <NavLink
          to="/admin/results"
          className={({ isActive }) =>
            isActive
              ? "menu active"
              : "menu"
          }
        >
          <FaClipboardList />
          {!collapsed && (
            <span>Results</span>
          )}
        </NavLink>

        <NavLink
    to="/admin/statistics"
    className={({ isActive }) =>
        isActive ? "menu active" : "menu"
    }
>
    <FaChartPie />
    {!collapsed && <span>Statistics</span>}
</NavLink>

        <NavLink
          to="/admin/settings"
          className={({ isActive }) =>
            isActive
              ? "menu active"
              : "menu"
          }
        >
          <FaCog />
          {!collapsed && (
            <span>Settings</span>
          )}
        </NavLink>

      </nav>

      <button
        className="logout-button"
        onClick={logout}
      >
        <FaSignOutAlt />

        {!collapsed && "Logout"}

      </button>

    </aside>

  );

}

export default AdminSidebar;
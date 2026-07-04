import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaUsers,
  FaBook,
  FaQuestionCircle,
  FaChartBar,
} from "react-icons/fa";

import { getResultHistory } from "../../utils/storage";
import { adminLogout } from "../../utils/adminAuth";
import AdminSidebar from "../../Components/AdminSidebar/AdminSidebar";
import DashboardCard from "../../Components/DashboardCard/DashboardCard";

import "./Admin.css";

function Admin() {

  const navigate = useNavigate();

  const [results, setResults] = useState([]);

  useEffect(() => {
    const loadResults = async () => {
      const data = await getResultHistory();
      setResults(data);
    };
    loadResults();
  }, []);

  const totalStudents = new Set(
    results.map((item) => item.rollNumber)
  ).size;

  const totalExams = results.length;

  const totalQuestions = results.reduce(
    (sum, item) => sum + (Number(item.totalQuestions) || 0),
    0
  );

  const averageMarks =
    results.length === 0
      ? 0
      : (
          results.reduce(
            (sum, item) => sum + Number(item.percentage || 0),
            0
          ) / results.length
        ).toFixed(1);

  const logout = () => {
    adminLogout();
    navigate("/admin-login");
  };

  return (

    <div className="admin-layout">

      {/* Sidebar Placeholder */}

      <aside className="admin-sidebar">
<AdminSidebar />

      </aside>

      {/* Main Content */}

      <main className="admin-content">

        <header className="admin-header">

          <h1>
            Engineering College
            Examination System
          </h1>

          <p>
            Administrator Dashboard
          </p>

        </header>

        {/* Statistics */}

        <section className="stats-grid">

  <DashboardCard
    title="Total Students"
    value={totalStudents}
    icon={<FaUsers />}
    color="#2563EB"
  />

  <DashboardCard
    title="Total Exams"
    value={totalExams}
    icon={<FaBook />}
    color="#16A34A"
  />

  <DashboardCard
    title="Total Questions"
    value={totalQuestions}
    icon={<FaQuestionCircle />}
    color="#F59E0B"
  />

  <DashboardCard
    title="Average Score"
    value={`${averageMarks}%`}
    icon={<FaChartBar />}
    color="#DC2626"
  />

</section>

        {/* Quick Actions */}

        <section className="quick-actions">

          <h2>Quick Actions</h2>

          <div className="action-buttons">

            <button onClick={() => navigate("/admin/exams")}>Create Exam</button>

            <button onClick={() => navigate("/admin/questions")}>Add Question</button>

            <button onClick={() => navigate("/admin/results")}>View Results</button>

            <button onClick={() => navigate("/admin/statistics")}>Statistics</button>

          </div>

        </section>

        {/* Recent Activity */}

        <section className="recent-results">

          <h2>Recent Results</h2>

          <table>

            <thead>

              <tr>

                <th>Student</th>

                <th>Subject</th>

                <th>Marks</th>

                <th>Status</th>

              </tr>

            </thead>

            <tbody>

              {results.length === 0 ? (

                <tr>

                  <td colSpan="4">

                    No Results Available

                  </td>

                </tr>

              ) : (

                results.slice(0, 5).map((item) => (

                  <tr key={item.id}>

                    <td>{item.studentName}</td>

                    <td>{item.subject}</td>

                    <td>
                      {item.marksObtained}/
                      {item.totalMarks}
                    </td>

                    <td>{item.status}</td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </section>

      </main>

    </div>

  );

}

export default Admin;
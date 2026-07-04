import React from "react";

import {
  FaTrophy,
  FaArrowDown,
  FaBook,
  FaChartLine,
  FaUserGraduate,
  FaClipboardCheck,
} from "react-icons/fa";

import "./ReportCards.css";

function ReportCards({
  analytics,
}) {

  if (!analytics) return null;

  const {
    topStudent,
    lowestStudent,
    dashboard = {},
    subjects = [],
  } = analytics;

  // Highest Performing Subject
  const bestSubject =
    subjects.length > 0
      ? [...subjects].sort(
          (a, b) =>
            b.averagePercentage -
            a.averagePercentage
        )[0]
      : null;

  // Lowest Performing Subject
  const difficultSubject =
    subjects.length > 0
      ? [...subjects].sort(
          (a, b) =>
            a.averagePercentage -
            b.averagePercentage
        )[0]
      : null;

  return (

    <div className="report-grid">

      <div className="report-card">

        <FaTrophy className="gold"/>

        <h3>Top Performer</h3>

        <h2>

          {topStudent
            ? topStudent.studentName
            : "--"}

        </h2>

        <p>

          {topStudent
            ? `${topStudent.percentage}%`
            : "No Data"}

        </p>

      </div>

      <div className="report-card">

        <FaArrowDown className="red"/>

        <h3>Lowest Performer</h3>

        <h2>

          {lowestStudent
            ? lowestStudent.studentName
            : "--"}

        </h2>

        <p>

          {lowestStudent
            ? `${lowestStudent.percentage}%`
            : "No Data"}

        </p>

      </div>

      <div className="report-card">

        <FaBook className="blue"/>

        <h3>Best Subject</h3>

        <h2>

          {bestSubject
            ? bestSubject.subject
            : "--"}

        </h2>

        <p>

          {bestSubject
            ? `${bestSubject.averagePercentage}%`
            : "No Data"}

        </p>

      </div>

      <div className="report-card">

        <FaChartLine className="orange"/>

        <h3>Needs Improvement</h3>

        <h2>

          {difficultSubject
            ? difficultSubject.subject
            : "--"}

        </h2>

        <p>

          {difficultSubject
            ? `${difficultSubject.averagePercentage}%`
            : "No Data"}

        </p>

      </div>

      <div className="report-card">

        <FaUserGraduate className="green"/>

        <h3>Total Students</h3>

        <h2>

          {dashboard.totalStudents}

        </h2>

      </div>

      <div className="report-card">

        <FaClipboardCheck className="purple"/>

        <h3>System Health</h3>

        <h2>

          {dashboard.passPercentage >= 75
            ? "Excellent"
            : dashboard.passPercentage >= 50
            ? "Good"
            : "Needs Attention"}

        </h2>

        <p>

          Pass Rate :
          {" "}
          {dashboard.passPercentage}%

        </p>

      </div>

    </div>

  );

}

export default ReportCards;
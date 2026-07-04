import React from "react";
import {
  FaUserGraduate,
  FaIdCard,
  FaBook,
  FaCalendarAlt,
  FaClock,
  FaPercentage,
  FaAward,
  FaCheckCircle,
  FaTimesCircle,
} from "react-icons/fa";

import "./ResultCard.css";

function ResultCard({ result }) {
  if (!result) {
    return (
      <div className="result-empty">
        No Result Available
      </div>
    );
  }

  return (
    <div className="result-card">

      <div className="result-header">

        <h1>Examination Result</h1>

        <span
          className={
            result.status === "PASS"
              ? "status pass"
              : "status fail"
          }
        >
          {result.status}
        </span>

      </div>

      {result.malpracticeSubmitted && (
        <div className="malpractice-warning-banner">
          ⚠️ Malpractice Auto-Submit triggered. 3 security violations were recorded.
        </div>
      )}

      <div className="student-details">

        <div>
          <FaUserGraduate />
          <span>{result.studentName}</span>
        </div>

        <div>
          <FaIdCard />
          <span>{result.rollNumber}</span>
        </div>

        <div>
          <FaBook />
          <span>{result.subject}</span>
        </div>

        <div>
          <FaCalendarAlt />
          <span>{result.examDate}</span>
        </div>

        <div>
          <FaClock />
          <span>{result.timeTaken}</span>
        </div>

      </div>

      <div className="score-grid">

        <div className="score-card">
          <h3>Total</h3>
          <h2>{result.totalQuestions}</h2>
        </div>

        <div className="score-card">
          <h3>Correct</h3>
          <h2>{result.correct}</h2>
        </div>

        <div className="score-card">
          <h3>Wrong</h3>
          <h2>{result.wrong}</h2>
        </div>

        <div className="score-card">
          <h3>Unanswered</h3>
          <h2>{result.unanswered}</h2>
        </div>

      </div>

      <div className="result-summary">

        <div className="summary-item">

          <FaPercentage />

          <span>
            Percentage :
            <strong>{result.percentage}%</strong>
          </span>

        </div>

        <div className="summary-item">

          <FaAward />

          <span>
            Grade :
            <strong>{result.grade}</strong>
          </span>

        </div>

        <div className="summary-item">

          {result.status === "PASS"
            ? <FaCheckCircle />
            : <FaTimesCircle />
          }

          <span>
            Result :
            <strong>{result.status}</strong>
          </span>

        </div>

      </div>

    </div>
  );
}

export default ResultCard;
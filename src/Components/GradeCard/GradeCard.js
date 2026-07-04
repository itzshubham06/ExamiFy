import React from "react";
import { FaTrophy, FaCheckCircle, FaTimesCircle } from "react-icons/fa";
import "./GradeCard.css";

function GradeCard({ result }) {
  const isPass = result.status === "PASS";

  return (
    <div className={`grade-card ${isPass ? "pass-card" : "fail-card"}`}>

      <div className="grade-icon">
        {isPass ? <FaTrophy /> : <FaTimesCircle />}
      </div>

      <h2>Grade : {result.grade}</h2>

      <h3>{result.percentage}%</h3>

      <div className="status-row">
        {isPass ? (
          <>
            <FaCheckCircle />
            <span>PASS</span>
          </>
        ) : (
          <>
            <FaTimesCircle />
            <span>FAIL</span>
          </>
        )}
      </div>

    </div>
  );
}

export default GradeCard;                         
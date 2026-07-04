import React from "react";
import "./ProgressBar.css";

function ProgressBar({ currentQuestion, totalQuestions }) {
  const percentage = Math.round(
    ((currentQuestion + 1) / totalQuestions) * 100
  );

  return (
    <div className="progress-container">

      <div className="progress-info">

        <span>
          Question {currentQuestion + 1} of {totalQuestions}
        </span>

        <span>{percentage}% Completed</span>

      </div>

      <div className="progress-track">

        <div
          className="progress-fill"
          style={{
            width: `${percentage}%`,
          }}
        ></div>

      </div>

    </div>
  );
}

export default ProgressBar;
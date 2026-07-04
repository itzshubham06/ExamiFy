import React from "react";
import "./CircularProgress.css";

function CircularProgress({
  percentage = 0,
  marks = 0,
  totalMarks = 0,
}) {

  const radius = 85;
  const stroke = 12;

  const normalizedRadius = radius - stroke / 2;

  const circumference =
    normalizedRadius * 2 * Math.PI;

  const strokeDashoffset =
    circumference -
    (percentage / 100) * circumference;

  return (

    <div className="circle-card">

      <svg
        height={radius * 2}
        width={radius * 2}
        className="progress-ring"
      >

        {/* Background Circle */}

        <circle
          stroke="#E5E7EB"
          fill="transparent"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />

        {/* Progress Circle */}

        <circle
          className="progress-circle"
          stroke="#2563EB"
          fill="transparent"
          strokeWidth={stroke}
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />

      </svg>

      <div className="circle-content">

        <h2>{percentage}%</h2>

        <p>
          {marks} / {totalMarks}
        </p>

      </div>

    </div>

  );

}

export default CircularProgress;
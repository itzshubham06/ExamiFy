import React from "react";
import {
  FaCheckCircle,
  FaTimesCircle,
  FaQuestionCircle,
  FaTasks,
  FaBullseye,
  FaChartLine,
} from "react-icons/fa";

import "./ReviewSummary.css";

function ReviewSummary({ result }) {

  const accuracy =
    result.attempted === 0
      ? 0
      : (
          (result.correct / result.attempted) *
          100
        ).toFixed(1);

  const cards = [
    {
      title: "Total Questions",
      value: result.totalQuestions,
      icon: <FaTasks />,
      color: "#2563EB",
    },
    {
      title: "Correct",
      value: result.correct,
      icon: <FaCheckCircle />,
      color: "#16A34A",
    },
    {
      title: "Wrong",
      value: result.wrong,
      icon: <FaTimesCircle />,
      color: "#DC2626",
    },
    {
      title: "Unanswered",
      value: result.unanswered,
      icon: <FaQuestionCircle />,
      color: "#F59E0B",
    },
  ];

  return (
    <div className="review-summary">

      <div className="review-summary-grid">

        {cards.map((card, index) => (

          <div
            className="review-summary-card"
            key={index}
          >

            <div
              className="review-summary-icon"
              style={{
                background: card.color,
              }}
            >
              {card.icon}
            </div>

            <h2>{card.value}</h2>

            <p>{card.title}</p>

          </div>

        ))}

      </div>

      <div className="accuracy-card">

        <div className="accuracy-header">

          <FaBullseye />

          Accuracy

        </div>

        <div className="accuracy-progress">

          <div
            className="accuracy-fill"
            style={{
              width: `${accuracy}%`,
            }}
          ></div>

        </div>

        <div className="accuracy-value">

          <FaChartLine />

          {accuracy}%

        </div>

      </div>

    </div>
  );
}

export default ReviewSummary;
import React from "react";
import {
  FaCheckCircle,
  FaTimesCircle,
  FaQuestionCircle,
  FaAward,
} from "react-icons/fa";

import "./ResultSummary.css";

function ResultSummary({ result }) {

  const cards = [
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
    {
      title: "Marks",
      value: `${result.marksObtained}/${result.totalMarks}`,
      icon: <FaAward />,
      color: "#2563EB",
    },
  ];

  return (

    <div className="summary-grid">

      {cards.map((card, index) => (

        <div
          className="summary-card"
          key={index}
        >

          <div
            className="summary-icon"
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

  );

}

export default ResultSummary;
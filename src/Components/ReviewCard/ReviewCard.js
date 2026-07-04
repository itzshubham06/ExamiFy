import React from "react";
import "./ReviewCard.css";


function ReviewCard({
  question,
  selectedAnswer,
}) {
  return (
    <div className="review-card">

      <h2>{question.question}</h2>

      <div className="review-options">

        {question.options.map((option, index) => {

          let className = "review-option";

          if (index === question.answer) {
            className += " correct";
          }

          if (
            index === selectedAnswer &&
            selectedAnswer !== question.answer
          ) {
            className += " wrong";
          }

          return (
            <div
              key={index}
              className={className}
            >
              {option}
            </div>
          );

        })}

      </div>

      <div className="student-answer">

        <strong>Your Answer :</strong>{" "}

        {selectedAnswer !== undefined
          ? question.options[selectedAnswer]
          : "Not Attempted"}

      </div>

      <div className="correct-answer">

        <strong>Correct Answer :</strong>{" "}

        {question.options[question.answer]}

      </div>

      <div className="explanation">

        <strong>Explanation</strong>

        <p>{question.explanation}</p>

      </div>

    </div>
  );
}

export default ReviewCard;
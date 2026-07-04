import React from "react";
import "./QuestionCard.css";

function QuestionCard({
  question,
  currentQuestion,
  totalQuestions,
  selectedAnswer,
  onAnswerSelect,
}) {
  if (!question) {
    return (
      <div className="question-card">
        <h2>No Question Available</h2>
      </div>
    );
  }

  return (
    <div className="question-card">

      {/* Question Header */}

      <div className="question-header">

        <h2>
          Question {currentQuestion + 1} of {totalQuestions}
        </h2>

      </div>

      {/* Question */}

      <div className="question-body">

        <h3>{question.question}</h3>

      </div>

      {/* Options */}

      <div className="options-container">

        {question.options.map((option, index) => (

          <label
            key={index}
            className={`option ${
              selectedAnswer === index ? "selected" : ""
            }`}
          >

            <input
              type="radio"
              name={`question-${question.id}`}
              checked={selectedAnswer === index}
              onChange={() => onAnswerSelect(index)}
            />

            <span>{option}</span>

          </label>

        ))}

      </div>

    </div>
  );
}

export default QuestionCard;
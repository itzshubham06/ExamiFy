import React from "react";
import {
  FaArrowLeft,
  FaArrowRight,
} from "react-icons/fa";
import "./NavigationButtons.css";

function NavigationButtons({
  currentQuestion,
  totalQuestions,
  onPrevious,
  onNext,
}) {
  return (
    <div className="navigation-container">

      <button
        className="nav-btn previous-btn"
        onClick={onPrevious}
        disabled={currentQuestion === 0}
      >
        <FaArrowLeft />
        Previous
      </button>

      <span className="question-counter">
        Question {currentQuestion + 1} of {totalQuestions}
      </span>

      <button
        className="nav-btn next-btn"
        onClick={onNext}
        disabled={currentQuestion === totalQuestions - 1}
      >
        Next
        <FaArrowRight />
      </button>

    </div>
  );
}

export default NavigationButtons;
import React from "react";
import "./QuestionPalette.css";

function QuestionPalette({
  questions,
  currentQuestion,
  answers,
  reviewQuestions,
  onQuestionSelect,
}) {

  const answeredCount = Object.keys(answers).length;
  const reviewCount = reviewQuestions.length;
  const unansweredCount = questions.length - answeredCount;

  const getButtonClass = (question, index) => {

    if (index === currentQuestion) {
      return "palette-btn current";
    }

    if (reviewQuestions.includes(question.id)) {
      return "palette-btn review";
    }

    if (answers[question.id] !== undefined) {
      return "palette-btn answered";
    }

    return "palette-btn unanswered";
  };

  return (
    <div className="palette-container">

      <h3 className="palette-title">
        Question Palette
      </h3>

      <div className="palette-grid">

        {questions.map((question, index) => (

          <button
            key={question.id}
            className={getButtonClass(question, index)}
            onClick={() => onQuestionSelect(index)}
          >
            {index + 1}
          </button>

        ))}

      </div>

      <div className="palette-summary">

        <div className="summary-card answered-card">
          <h4>{answeredCount}</h4>
          <p>Answered</p>
        </div>

        <div className="summary-card review-card">
          <h4>{reviewCount}</h4>
          <p>Review</p>
        </div>

        <div className="summary-card unanswered-card">
          <h4>{unansweredCount}</h4>
          <p>Unanswered</p>
        </div>

        <div className="summary-card total-card">
          <h4>{questions.length}</h4>
          <p>Total</p>
        </div>

      </div>

      <div className="palette-legend">

        <div>
          <span className="legend current"></span>
          Current
        </div>

        <div>
          <span className="legend answered"></span>
          Answered
        </div>

        <div>
          <span className="legend review"></span>
          Review
        </div>

        <div>
          <span className="legend unanswered"></span>
          Unanswered
        </div>

      </div>

    </div>
  );
}

export default QuestionPalette;
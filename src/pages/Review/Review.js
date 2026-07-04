import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import ReviewCard from "../../Components/ReviewCard/ReviewCard";
import QuestionPalette from "../../Components/QuestionPalette/QuestionPalette";
import ReviewSummary from "../../Components/ReviewSummary/ReviewSummary";

import { getData } from "../../utils/storage";

import "./Review.css";

function Review() {

  const navigate = useNavigate();

  const reviewData = getData("reviewData");
  const result = getData("currentResult");
  const {
  questions,
  answers,
  reviewQuestions,
} = reviewData;
const [currentQuestion, setCurrentQuestion] =
  useState(0);
const question = questions[currentQuestion];

  if (!reviewData) {
    return (
      <div className="review-empty">
        <h2>No Review Data Found</h2>

        <button
          onClick={() => navigate("/history")}
        >
          Go Back
        </button>
      </div>
    );
  }

  return (

    <div className="review-page">

      <div className="review-header">

        <h1>Answer Review</h1>

        <button
          className="dashboard-btn"
          onClick={() => navigate("/dashboard")}
        >
          Dashboard
        </button>

      </div>
      <ReviewSummary result={result} />

      <QuestionPalette
        questions={questions}
        currentQuestion={currentQuestion}
        answers={answers}
        reviewQuestions={reviewQuestions}
        onQuestionSelect={setCurrentQuestion}
      />

      <ReviewCard
        question={question}
        selectedAnswer={
          answers[question.id]
        }
      />

      <div className="review-navigation">

        <button
          disabled={currentQuestion === 0}
          onClick={() =>
            setCurrentQuestion(
              currentQuestion - 1
            )
          }
        >
          Previous
        </button>

        <span>

          Question {currentQuestion + 1}
          {" / "}
          {questions.length}

        </span>

        <button
          disabled={
            currentQuestion ===
            questions.length - 1
          }
          onClick={() =>
            setCurrentQuestion(
              currentQuestion + 1
            )
          }
        >
          Next
        </button>

      </div>

    </div>

  );

}

export default Review;
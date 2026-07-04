import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

import { getExamQuestions, getQuestionsByIds } from "../../utils/questionservice";
import {saveData,saveResultHistory,removeData,getData,} from "../../utils/storage";
import { calculateResult } from "../../utils/grading";
import { buildResultObject } from "../../utils/resultBuilder";
import { getSelectedExam } from "../../utils/examStorage";
import api from "../../services/api";

import Timer from "../../Components/Timer/Timer";
import ProgressBar from "../../Components/ProgressBar/ProgressBar";
import QuestionCard from "../../Components/QuestionCard/QuestionCard";
import QuestionPalette from "../../Components/QuestionPalette/QuestionPalette";
import ConfirmationModal from "../../Components/ConfirmationModal/ConfirmationModal";
import NavigationButtons from "../../Components/NavigationButtons/NavigationButtons";
import SubmitButton from "../../Components/SubmitButton/SubmitButton";
import "./Exam.css";

function Exam() {

  // -----------------------------      
  // States
  // -----------------------------

  const [questions, setQuestions] = useState([]);

  const [currentQuestion, setCurrentQuestion] = useState(0);

  const [answers, setAnswers] = useState({});
  const [reviewQuestions, setReviewQuestions] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [examStartTime, setExamStartTime] = useState(null);

  const [selectedExam] = useState(() => getSelectedExam());
  const [subject] = useState(selectedExam ? selectedExam.subject : "Programming");
  const [difficulty] = useState(selectedExam ? selectedExam.difficulty || "Easy" : "Easy");
  const [duration] = useState(selectedExam ? Number(selectedExam.duration) * 60 : 1800);

  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  // Secure Mode States
  const [secureActive, setSecureActive] = useState(false);
  const [violationCount, setViolationCount] = useState(0);
  const [showWarning, setShowWarning] = useState(false);
  const [warningMessage, setWarningMessage] = useState("");

  const submitExam = useCallback(async (isMalpractice = false) => {
    exitFullscreen();
    setSubmitting(true);

    const student = getData("loggedInStudent");

    const examResult = calculateResult(
      questions,
      answers
    );

    const timeDiffSeconds = Math.floor((Date.now() - (examStartTime || Date.now())) / 1000);

    const resultObject = buildResultObject({
      student,
      examName: selectedExam ? selectedExam.examName : "Programming Examination",
      subject: selectedExam ? selectedExam.subject : "Programming",
      semester: student.semester,
      duration: formatTime(duration),
      timeTaken: formatTime(timeDiffSeconds > 0 ? timeDiffSeconds : 0),
      result: examResult,
    });

    if (isMalpractice) {
      resultObject.malpracticeSubmitted = true;
      resultObject.violationsCount = Number(localStorage.getItem("maxWarnings")) || 3;
    }

    saveData("currentResult", resultObject);

    try {
      await saveResultHistory(resultObject);
    } catch (error) {
      console.error("Failed to save result to DB:", error);
    }
   
    saveData("reviewData", {
      questions,
      answers,
      reviewQuestions,
    });

    removeData("examAnswers");
    removeData("currentQuestion");
    removeData("reviewQuestions");
    removeData("examStartTime");
    removeData("examQuestions");

    setTimeout(() => {
      setSubmitting(false);
      // Save complete exam review data
      saveData("reviewData", {
        questions,
        answers,
        reviewQuestions,
      });
      navigate("/result");
    }, 1200);
  }, [questions, answers, reviewQuestions, duration, examStartTime, selectedExam, navigate]);

  const enterFullscreen = () => {
    const elem = document.documentElement;
    if (elem.requestFullscreen) {
      elem.requestFullscreen();
    } else if (elem.webkitRequestFullscreen) {
      elem.webkitRequestFullscreen();
    } else if (elem.mozRequestFullScreen) {
      elem.mozRequestFullScreen();
    } else if (elem.msRequestFullscreen) {
      elem.msRequestFullscreen();
    }
  };

  const exitFullscreen = () => {
    if (document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement) {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
      } else if (document.mozCancelFullScreen) {
        document.mozCancelFullScreen();
      } else if (document.msExitFullscreen) {
        document.msExitFullscreen();
      }
    }
  };

  const startSecureMode = () => {
    enterFullscreen();
    setSecureActive(true);
    setExamStartTime(Date.now());
    saveData("examStartTime", Date.now());
  };

  const triggerViolation = useCallback((reason) => {
    if (showWarning) return;

    setViolationCount((prev) => {
      const newCount = prev + 1;
      setWarningMessage(reason);
      setShowWarning(true);

      const maxAllowed = Number(localStorage.getItem("maxWarnings")) || 3;
      if (newCount >= maxAllowed) {
        submitExam(true);
      }
      return newCount;
    });
  }, [showWarning, submitExam]);

  const resumeSecureMode = () => {
    enterFullscreen();
    setShowWarning(false);
  };

  useEffect(() => {
    if (!secureActive) return;

    const handleFullscreenChange = () => {
      if (
        !document.fullscreenElement &&
        !document.webkitFullscreenElement &&
        !document.mozFullScreenElement &&
        !document.msFullscreenElement
      ) {
        triggerViolation("Exiting fullscreen is prohibited during the exam.");
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden || document.visibilityState === "hidden") {
        triggerViolation("Switching tabs or opening other windows is prohibited.");
      }
    };

    const handleBlur = () => {
      triggerViolation("Focus lost on exam window. Do not click outside the exam screen.");
    };

    const preventCopyPaste = (e) => {
      if (localStorage.getItem("disableCopyPaste") !== "false") {
        e.preventDefault();
      }
    };

    const preventContextMenu = (e) => {
      if (localStorage.getItem("disableRightClick") !== "false") {
        e.preventDefault();
      }
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    document.addEventListener("webkitfullscreenchange", handleFullscreenChange);
    document.addEventListener("mozfullscreenchange", handleFullscreenChange);
    document.addEventListener("MSFullscreenChange", handleFullscreenChange);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("blur", handleBlur);
    document.addEventListener("copy", preventCopyPaste);
    document.addEventListener("cut", preventCopyPaste);
    document.addEventListener("paste", preventCopyPaste);
    document.addEventListener("contextmenu", preventContextMenu);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      document.removeEventListener("webkitfullscreenchange", handleFullscreenChange);
      document.removeEventListener("mozfullscreenchange", handleFullscreenChange);
      document.removeEventListener("MSFullscreenChange", handleFullscreenChange);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("blur", handleBlur);
      document.removeEventListener("copy", preventCopyPaste);
      document.removeEventListener("cut", preventCopyPaste);
      document.removeEventListener("paste", preventCopyPaste);
      document.removeEventListener("contextmenu", preventContextMenu);
    };
  }, [secureActive, showWarning, triggerViolation]);

  // -----------------------------
  // Load Questions
  // -----------------------------
useEffect(() => {
  const loadExamData = async () => {
    const student = getData("loggedInStudent");
    if (student && selectedExam) {
      try {
        const resultsResponse = await api.get("/results", {
          params: { rollNumber: student.rollNumber }
        });
        const studentResults = resultsResponse.data.results || [];
        const alreadyTaken = studentResults.some(r => r.examName === selectedExam.examName);
        if (alreadyTaken || selectedExam.status === "Completed") {
          alert("You have already completed this exam or the exam is no longer active.");
          navigate("/dashboard");
          return;
        }
      } catch (err) {
        console.error("Error checking exam eligibility:", err);
      }
    }

    const savedQuestions = getData("examQuestions");
    const savedReview = getData("reviewQuestions");
    const savedAnswers = getData("examAnswers");
    const savedQuestion = getData("currentQuestion");
    const savedStartTime = getData("examStartTime");
    
    let questionsToUse = [];
    if (savedQuestions && savedQuestions.length > 0) {
      questionsToUse = savedQuestions;
    } else if (selectedExam && selectedExam.questionIds && selectedExam.questionIds.length > 0) {
      questionsToUse = await getQuestionsByIds(selectedExam.questionIds);
    } else {
      questionsToUse = await getExamQuestions(
        subject,
        difficulty,
        20
      );
    }

    setQuestions(questionsToUse);
    saveData("examQuestions", questionsToUse);

    if (savedAnswers) {
      setAnswers(savedAnswers);
    }

    if (savedReview) {
      setReviewQuestions(savedReview);
    }

    if (savedQuestion !== null) {
      setCurrentQuestion(savedQuestion);
    }

    const startTime = savedStartTime || Date.now();
    setExamStartTime(startTime);
    saveData("examStartTime", startTime);
  };

  loadExamData();
}, [selectedExam, subject, difficulty, navigate]);
useEffect(() => {
  saveData("examAnswers", answers);
}, [answers]);

useEffect(() => {
  saveData("reviewQuestions", reviewQuestions);
}, [reviewQuestions]);

useEffect(() => {
  saveData("currentQuestion", currentQuestion);
}, [currentQuestion]);

const openSubmitModal = () => {
  setShowModal(true);
};

const closeSubmitModal = () => {
  setShowModal(false);
};
  // -----------------------------
  // Save Selected Answer
  // -----------------------------
const handleAnswerSelect = (answerIndex) => {

  const updatedAnswers = {

    ...answers,

    [questions[currentQuestion].id]: answerIndex,

  };

  setAnswers(updatedAnswers);

};

const toggleReview = () => {
  const id = questions[currentQuestion].id;

  if (reviewQuestions.includes(id)) {
    setReviewQuestions(
      reviewQuestions.filter(
        (questionId) => questionId !== id
      )
    );
  } else {
    setReviewQuestions([
      ...reviewQuestions,
      id,
    ]);
  }
};

const skipQuestion = () => {
  if (currentQuestion < questions.length - 1) {
    setCurrentQuestion(currentQuestion + 1);
  }
};
const confirmSubmission = () => {
  submitExam();
};

  // -----------------------------
  // Previous Question
  // -----------------------------

  const previousQuestion = () => {

    if (currentQuestion > 0) {

      const previous = currentQuestion - 1;

      setCurrentQuestion(previous);
    }

  };
  

  // -----------------------------
  // Next Question
  // -----------------------------

  const nextQuestion = () => {

    if (currentQuestion < questions.length - 1) {

      const next = currentQuestion + 1;

      setCurrentQuestion(next);
    }

  };

  // -----------------------------
  // Timer Finished
  // -----------------------------

const handleTimeUp = () => {
  submitExam();
};

const formatTime = (seconds) => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}m ${remainingSeconds}s`;
};


  // -----------------------------
  // Loading
  // -----------------------------

  if (questions.length === 0) {
    return (
      <div className="loading">
        Loading Questions...
      </div>
    );
  }

  if (!secureActive) {
    return (
      <div className="secure-overlay">
        <div className="secure-overlay-card">
          <div className="secure-lock-icon">🔒</div>
          <h2>Secure Examination Mode Required</h2>
          <p>
            To take this exam, you must enter secure mode. This will open the exam in fullscreen, disable tab switching, and restrict copy-paste shortcuts to ensure exam integrity.
          </p>
          <div className="rules-list">
            <div className="rule-item">⚠️ Exiting fullscreen mode triggers a warning.</div>
            <div className="rule-item">⚠️ Switching tabs or closing the window triggers a warning.</div>
            <div className="rule-item">⚠️ Right-clicks and copy-paste shortcuts are disabled.</div>
            <div className="rule-item warning-highlight">🚫 Reaching <strong>{Number(localStorage.getItem("maxWarnings")) || 3} warnings</strong> submits your exam immediately.</div>
          </div>
          <button className="start-secure-btn" onClick={startSecureMode}>
            Enter Secure Mode & Start Exam
          </button>
        </div>
      </div>
    );
  }

  // -----------------------------
  // Current Question
  // -----------------------------

  const question = questions[currentQuestion];

  return (
    <div className="exam-container">
      {/* Header */}
      <div className="exam-header">
        <h1>Online Examination</h1>
        <Timer
          duration={duration}
          onTimeUp={handleTimeUp}
        />
      </div>

      {/* Progress */}
      <ProgressBar
        currentQuestion={currentQuestion}
        totalQuestions={questions.length}
      />

      {/* Question */}
      <QuestionCard
        question={question}
        currentQuestion={currentQuestion}
        totalQuestions={questions.length}
        selectedAnswer={answers[question.id]}
        onAnswerSelect={handleAnswerSelect}
      />
      <QuestionPalette
        questions={questions}
        currentQuestion={currentQuestion}
        answers={answers}
        reviewQuestions={reviewQuestions}
        onQuestionSelect={setCurrentQuestion}
      />

      {/* Navigation */}
      <div className="exam-actions">
        <button
          className="review-btn"
          onClick={toggleReview}
        >
          {reviewQuestions.includes(question.id)
            ? "Remove Review"
            : "Flag for Review"}
        </button>
        <button
          className="skip-btn"
          onClick={skipQuestion}
        >
          Skip Question
        </button>
      </div>
      <NavigationButtons
        currentQuestion={currentQuestion}
        totalQuestions={questions.length}
        onPrevious={previousQuestion}
        onNext={nextQuestion}
      />

      <SubmitButton
        loading={submitting}
        onClick={openSubmitModal}
      />
      <ConfirmationModal
        isOpen={showModal}
        title="Submit Examination"
        message="Are you sure you want to submit your examination? You will not be able to change your answers after submission."
        confirmText="Submit Exam"
        cancelText="Continue Exam"
        onConfirm={() => submitExam(false)}
        onCancel={closeSubmitModal}
      />

      {showWarning && (
        <div className="warning-overlay">
          <div className="warning-card">
            <div className="warning-icon">⚠️</div>
            <h2>Security Violation Detected</h2>
            <p className="warning-reason">{warningMessage}</p>
            <div className="warning-details">
              Warning <strong>{violationCount} of {Number(localStorage.getItem("maxWarnings")) || 3}</strong>
            </div>
            <p className="warning-subtext">
              Reaching {Number(localStorage.getItem("maxWarnings")) || 3} warnings will automatically submit your exam.
            </p>
            {violationCount < (Number(localStorage.getItem("maxWarnings")) || 3) && (
              <button className="resume-secure-btn" onClick={resumeSecureMode}>
                Re-Enter Fullscreen & Resume
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Exam;  
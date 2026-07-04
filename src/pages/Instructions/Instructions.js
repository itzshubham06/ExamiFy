import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getSelectedExam } from "../../utils/examStorage";
import { getData } from "../../utils/storage";
import api from "../../services/api";

import "./Instructions.css";

function Instructions() {

  const navigate = useNavigate();

  const [exam, setExam] = useState(null);

  useEffect(() => {

    const selectedExam = getSelectedExam();

    if (!selectedExam) {

      navigate("/dashboard");

      return;

    }

    const checkExamEligibility = async () => {
      try {
        const student = getData("loggedInStudent");
        if (student) {
          const resultsResponse = await api.get("/results", {
            params: { rollNumber: student.rollNumber }
          });
          const studentResults = resultsResponse.data.results || [];
          const alreadyTaken = studentResults.some(r => r.examName === selectedExam.examName);
          if (alreadyTaken || selectedExam.status === "Completed") {
            alert("You have already completed this exam or the exam is no longer active.");
            navigate("/dashboard");
          }
        }
      } catch (err) {
        console.error("Error checking exam eligibility:", err);
      }
    };

    setExam(selectedExam);
    checkExamEligibility();

  }, [navigate]);

  const startExam = () => {

    navigate("/exam");

  };

  return (

    <div className="instructions-container">

      <h1 className="page-title">

        Examination Instructions

      </h1>

      {exam && (

        <div className="instructions-grid">

          {/* Exam Details */}

          <div className="details-card">

            <h2>Exam Details</h2>

            <p><strong>Exam Name :</strong> {exam.examName}</p>

            <p><strong>Subject :</strong> {exam.subject}</p>

            <p><strong>Branch :</strong> {exam.branch}</p>

            <p><strong>Semester :</strong> {exam.semester}</p>

            <p><strong>Duration :</strong> {exam.duration} Minutes</p>

            <p><strong>Total Questions :</strong> {exam.totalQuestions}</p>

            <p><strong>Passing Marks :</strong> {exam.passingMarks}</p>

            <p><strong>Status :</strong> {exam.status}</p>

          </div>

          {/* Instructions */}

          <div className="instruction-card">

            <h2>Instructions</h2>

            <ul>

              <li>Read all questions carefully before answering.</li>

              <li>Each question has only one correct answer.</li>

              <li>Do not refresh or close the browser during the examination.</li>

              <li>The timer starts immediately after clicking "Start Examination".</li>

              <li>Once submitted, answers cannot be changed.</li>

              <li>Your exam will be submitted automatically when the timer expires.</li>

            </ul>

          </div>

        </div>

      )}

      <div className="start-container">

        <button
          className="start-button"
          onClick={startExam}
        >

          Start Examination

        </button>

      </div>

    </div>

  );

}

export default Instructions;
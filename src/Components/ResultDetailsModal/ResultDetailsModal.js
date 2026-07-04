import React from "react";
import {
  FaTimes,
  FaUserGraduate,
  FaBook,
  FaCalendarAlt,
  FaClock,
  FaPercentage,
  FaAward,
  FaCheckCircle,
  FaTimesCircle,
} from "react-icons/fa";

import "./ResultDetailsModal.css";

function ResultDetailsModal({
  result,
  onClose,
}) {

  if (!result) return null;

  return (

    <div
      className="modal-overlay"
      onClick={onClose}
    >

      <div
        className="modal-container"
        onClick={(event) =>
          event.stopPropagation()
        }
      >

        <div className="modal-header">

          <h2>Student Result Details</h2>

          <button
            className="close-btn"
            onClick={onClose}
          >

            <FaTimes />

          </button>

        </div>

        <div className="modal-content">

          <div className="info-grid">

            <div className="info-card">

              <FaUserGraduate />

              <div>

                <label>Student Name</label>

                <p>{result.studentName}</p>

              </div>

            </div>

            <div className="info-card">

              <FaUserGraduate />

              <div>

                <label>Roll Number</label>

                <p>{result.rollNumber}</p>

              </div>

            </div>

            <div className="info-card">

              <FaBook />

              <div>

                <label>Subject</label>

                <p>{result.subject}</p>

              </div>

            </div>

            <div className="info-card">

              <FaBook />

              <div>

                <label>Semester</label>

                <p>{result.semester}</p>

              </div>

            </div>

            <div className="info-card">

              <FaCalendarAlt />

              <div>

                <label>Exam Date</label>

                <p>{result.examDate}</p>

              </div>

            </div>

            <div className="info-card">

              <FaClock />

              <div>

                <label>Time Taken</label>

                <p>{result.timeTaken}</p>

              </div>

            </div>

          </div>

          <div className="score-section">

            <h3>Performance Summary</h3>

            <div className="score-grid">

              <div className="score-box">

                <h4>Marks</h4>

                <p>

                  {result.marksObtained}/
                  {result.totalMarks}

                </p>

              </div>

              <div className="score-box">

                <FaPercentage />

                <h4>Percentage</h4>

                <p>{result.percentage}%</p>

              </div>

              <div className="score-box">

                <FaAward />

                <h4>Grade</h4>

                <p>{result.grade}</p>

              </div>

              <div className="score-box">

                {result.status === "PASS"
                  ? <FaCheckCircle />
                  : <FaTimesCircle />
                }

                <h4>Status</h4>

                <p
                  className={
                    result.status === "PASS"
                      ? "pass"
                      : "fail"
                  }
                >

                  {result.status}

                </p>

              </div>

            </div>

          </div>

          <div className="summary-grid">

            <div>

              <strong>Total Questions</strong>

              <p>{result.totalQuestions}</p>

            </div>

            <div>

              <strong>Attempted</strong>

              <p>{result.attempted}</p>

            </div>

            <div>

              <strong>Correct</strong>

              <p>{result.correct}</p>

            </div>

            <div>

              <strong>Wrong</strong>

              <p>{result.wrong}</p>

            </div>

            <div>

              <strong>Unanswered</strong>

              <p>{result.unanswered}</p>

            </div>

          </div>

        </div>

      </div>

    </div>

  );

}

export default ResultDetailsModal;
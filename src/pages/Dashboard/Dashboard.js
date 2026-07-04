import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    FaClock,
    FaBook,
    FaPlayCircle
} from "react-icons/fa";

import {
    getStudentExams,
    saveSelectedExam
} from "../../utils/examStorage";

import {
    getData,
    getResultHistory
} from "../../utils/storage";

import "./Dashboard.css";

function Dashboard() {

    const navigate = useNavigate();

    const [student, setStudent] = useState(null);

    const [availableExams, setAvailableExams] = useState([]);

    useEffect(() => {
        const loadDashboardData = async () => {
            const loggedStudent = getData("loggedInStudent");
            setStudent(loggedStudent);
            if (loggedStudent) {
                try {
                    const exams = await getStudentExams(loggedStudent);
                    const results = await getResultHistory();
                    const studentResults = results.filter(r => r.rollNumber === loggedStudent.rollNumber);
                    const examsWithStatus = exams.map(exam => {
                        const hasSubmitted = studentResults.some(r => r.examName === exam.examName);
                        return {
                            ...exam,
                            completed: hasSubmitted
                        };
                    });
                    const activeExams = examsWithStatus.filter(exam => !exam.completed && exam.status !== "Completed");
                    setAvailableExams(activeExams);
                } catch (err) {
                    console.error("Failed to load dashboard data:", err);
                }
            }
        };
        loadDashboardData();
    }, []);

    const startExam = (exam) => {

        saveSelectedExam(exam);

        navigate("/instructions");

    };

    return (

        <div className="dashboard">

            <h1>

                Student Dashboard

            </h1>

            {student && (

                <div className="student-card">

                    <h3>

                        Welcome {student.name}

                    </h3>

                    <p>

                        Roll Number :
                        {student.rollNumber}

                    </p>

                    <p>

                        Branch :
                        {student.branch}

                    </p>

                    <p>

                        Semester :
                        {student.semester}

                    </p>

                </div>

            )}

            <h2>

                Available Examinations

            </h2>

            {availableExams.length === 0 ? (

                <div className="no-exams">

                    No Examination Available

                </div>

            ) : (

                <div className="exam-grid">

                    {availableExams.map((exam) => (

                        <div
                            key={exam.id}
                            className="exam-card"
                        >

                            <h3>

                                {exam.examName}

                            </h3>

                            <p>

                                <FaBook />

                                {exam.subject}

                            </p>

                            <p>

                                Semester :
                                {exam.semester}

                            </p>

                            <p>

                                Branch :
                                {exam.branch}

                            </p>

                            <p>

                                Questions :
                                {exam.totalQuestions}

                            </p>

                            <p>

                                <FaClock />

                                {exam.duration}
                                Minutes

                            </p>

                            {exam.completed ? (
                                <button className="completed-btn" disabled>
                                    ✓ Completed
                                </button>
                            ) : (
                                <button
                                    className="start-btn"
                                    onClick={() =>
                                        startExam(exam)
                                    }
                                >
                                    <FaPlayCircle />
                                    Start Exam
                                </button>
                            )}

                        </div>

                    ))}

                </div>

            )}

        </div>

    );

}

export default Dashboard;
import React, { useEffect, useState } from "react";
import {
  FaEdit,
  FaTrash,
  FaCheckCircle,
  FaTimesCircle,
  FaTasks,
} from "react-icons/fa";

import ExamForm from "../../Components/ExamForm/ExamForm";

import {
  getExams,
  addExam,
  updateExam,
  deleteExam,
  publishExam,
  unpublishExam,
} from "../../utils/examStorage";

import { useNavigate } from "react-router-dom";

import "./ExamManagement.css";

function ExamManagement() {

  const navigate = useNavigate();

  const [exams, setExams] = useState([]);

  const [editingExam, setEditingExam] =
    useState(null);

  useEffect(() => {

    loadExams();

  }, []);

  const loadExams = async () => {
    const list = await getExams();
    setExams(list);
  };

  const handleSave = async (exam) => {
    try {
      if (editingExam) {
        await updateExam({
          ...exam,
          id: editingExam.id,
        });
        setEditingExam(null);
      } else {
        await addExam(exam);
      }
      loadExams();
    } catch (err) {
      console.error(err);
      alert("Failed to save exam!");
    }
  };

  const handleDelete = async (id) => {
    if (
      window.confirm(
        "Delete this examination?"
      )
    ) {
      try {
        await deleteExam(id);
        loadExams();
      } catch (err) {
        console.error(err);
        alert("Failed to delete exam!");
      }
    }
  };

  const handlePublish = async (exam) => {
    try {
      if (exam.published) {
        await unpublishExam(exam.id);
      } else {
        await publishExam(exam.id);
      }
      loadExams();
    } catch (err) {
      console.error(err);
      alert("Failed to change exam status!");
    }
  };

  return (

    <div className="exam-management">

      <h1>

        Examination Management

      </h1>

      <ExamForm

        onSave={handleSave}

        editingExam={editingExam}

      />

      <table>

        <thead>

          <tr>

            <th>Exam</th>

            <th>Subject</th>

            <th>Semester</th>

            <th>Branch</th>

            <th>Duration</th>

            <th>Questions</th>

            <th>Status</th>

            <th>Published</th>

            <th>Actions</th>

          </tr>

        </thead>

        <tbody>

          {exams.length === 0 ? (

            <tr>

              <td colSpan="9">

                No Exams Created

              </td>

            </tr>

          ) : (

            exams.map((exam) => (

              <tr key={exam.id}>

                <td>{exam.examName}</td>

                <td>{exam.subject}</td>

                <td>{exam.semester}</td>

                <td>{exam.branch}</td>

                <td>

                  {exam.duration} min

                </td>

                <td>

                  {exam.totalQuestions}

                </td>

                <td>

                  {exam.status}

                </td>

                <td>

                  {exam.published ? (

                    <span
                      className="published"
                    >

                      Published

                    </span>

                  ) : (

                    <span
                      className="draft"
                    >

                      Draft

                    </span>

                  )}

                </td>

                <td>

                  <button

                    className="edit-btn"

                    onClick={() =>
                      setEditingExam(exam)
                    }

                  >

                    <FaEdit />

                  </button>

                  <button

                    className="delete-btn"

                    onClick={() =>
                      handleDelete(exam.id)
                    }

                  >

                    <FaTrash />

                  </button>

                  <button

                    className={
                      exam.published
                        ? "unpublish-btn"
                        : "publish-btn"
                    }

                    onClick={() =>
                      handlePublish(exam)
                    }

                  >

                    {exam.published ? (

                      <FaTimesCircle />

                    ) : (

                      <FaCheckCircle />

                    )}

                  </button>

                  <button

                    className="assign-btn"

                    onClick={() =>
                      navigate(
                        `/admin/exams/${exam.id}/questions`
                      )
                    }

                  >

                    <FaTasks />

                  </button>

                </td>

              </tr>

            ))

          )}

        </tbody>

      </table>

    </div>

  );

}

export default ExamManagement;
import React, {
  useEffect,
  useState,
} from "react";

import { useParams } from "react-router-dom";

import {
  getQuestions,
} from "../../services/questionService";

import {
  assignQuestionsToExam,
  getAssignedQuestionIds,
  getExamById,
} from "../../utils/examStorage";

import "./AssignQuestions.css";

function AssignQuestions() {

  const { id } = useParams();

  const [exam, setExam] = useState(null);

  const [questions, setQuestions] =
    useState([]);

  const [selectedQuestions,
    setSelectedQuestions] =
    useState([]);

  useEffect(() => {
    const loadAssignData = async () => {
      try {
        const examData = await getExamById(id);
        setExam(examData);

        const questionsResponse = await getQuestions({ limit: 1000 });
        setQuestions((questionsResponse.data.questions || []).map(q => ({
          ...q,
          id: q._id || q.id
        })));

        const assignedIds = await getAssignedQuestionIds(id);
        setSelectedQuestions(assignedIds);
      } catch (err) {
        console.error(err);
      }
    };

    loadAssignData();
  }, [id]);

  const toggleQuestion = (
    questionId
  ) => {

    if (
      selectedQuestions.includes(
        questionId
      )
    ) {

      setSelectedQuestions(

        selectedQuestions.filter(
          (id) =>
            id !== questionId
        )

      );

    } else {

      setSelectedQuestions([

        ...selectedQuestions,

        questionId,

      ]);

    }

  };

  const saveAssignment = async () => {
    try {
      await assignQuestionsToExam(
        id,
        selectedQuestions
      );

      alert(
        "Questions Assigned Successfully!"
      );
    } catch (err) {
      console.error(err);
      alert("Failed to assign questions!");
    }
  };

  if (!exam)
    return <h2>Loading...</h2>;

  return (

    <div className="assign-page">

      <h1>

        {exam.examName}

      </h1>

      <h3>

        Assign Questions

      </h3>

      <div className="question-list">

        {questions.map(
          (question) => (

            <div
              key={question.id}
              className="question-item"
            >

              <label>

                <input
                  type="checkbox"
                  checked={selectedQuestions.includes(
                    question.id
                  )}
                  onChange={() =>
                    toggleQuestion(
                      question.id
                    )
                  }
                />

                {question.question}

              </label>

            </div>

          )
        )}

      </div>

      <button
        className="save-btn"
        onClick={saveAssignment}
      >

        Save Assignment

      </button>

    </div>

  );

}

export default AssignQuestions;
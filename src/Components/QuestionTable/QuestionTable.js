import React, { useMemo, useState } from "react";
import {
  FaEdit,
  FaTrash,
  FaSearch,
} from "react-icons/fa";

import "./QuestionTable.css";

function QuestionTable({
  questions,
  onEdit,
  onDelete,
}) {

  const [search, setSearch] = useState("");
const [subjectFilter, setSubjectFilter] = useState("All");
const [difficultyFilter, setDifficultyFilter] = useState("All");
const [semesterFilter, setSemesterFilter] = useState("All");
const [sortBy, setSortBy] = useState("latest");
  const filteredQuestions = useMemo(() => {

  let filtered = [...questions];

  // Search
  filtered = filtered.filter((question) =>
    question.question
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // Subject
  if (subjectFilter !== "All") {
    filtered = filtered.filter(
      (question) =>
        question.subject === subjectFilter
    );
  }

  // Difficulty
  if (difficultyFilter !== "All") {
    filtered = filtered.filter(
      (question) =>
        question.difficulty === difficultyFilter
    );
  }

  // Semester
  if (semesterFilter !== "All") {
    filtered = filtered.filter(
    (question) =>
        question.semester === Number(semesterFilter)
);
  }

  // Sorting
  switch (sortBy) {

    case "question":
      filtered.sort((a, b) =>
        a.question.localeCompare(b.question)
      );
      break;

    case "subject":
      filtered.sort((a, b) =>
        a.subject.localeCompare(b.subject)
      );
      break;

    case "difficulty":
      filtered.sort((a, b) =>
        a.difficulty.localeCompare(b.difficulty)
      );
      break;

    case "oldest":
filtered.sort(
    (a, b) =>
        new Date(a.createdAt) -
        new Date(b.createdAt)
);      break;

    default:
filtered.sort(
    (a, b) =>
        new Date(b.createdAt) -
        new Date(a.createdAt)
);
  }

  return filtered;

}, [
  questions,
  search,
  subjectFilter,
  difficultyFilter,
  semesterFilter,
  sortBy,
]);

  return (

    <div className="question-table-container">

      <div className="table-toolbar">

        <div className="search-box">

          <FaSearch />

          <input
            type="text"
            placeholder="Search Question..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

        </div>

        <select
          value={subjectFilter}
          onChange={(e) =>
            setSubjectFilter(e.target.value)
          }
        >

          <option>All</option>
          <option>Programming</option>
          <option>Mathematics</option>
          <option>Data Structures</option>
          <option>DBMS</option>
          <option>Operating Systems</option>
          <option>Computer Networks</option>
          <option>Software Engineering</option>

        </select>

        <select
          value={difficultyFilter}
          onChange={(e) =>
            setDifficultyFilter(
              e.target.value
            )
          }
        >

          <option>All</option>
          <option>Easy</option>
          <option>Medium</option>
          <option>Hard</option>

        </select>
        <select
  value={semesterFilter}
  onChange={(e) =>
    setSemesterFilter(e.target.value)
  }
>

  <option>All</option>

  <option value="1">Semester 1</option>
<option value="2">Semester 2</option>
<option value="3">Semester 3</option>
<option value="4">Semester 4</option>
<option value="5">Semester 5</option>
<option value="6">Semester 6</option>
<option value="7">Semester 7</option>
<option value="8">Semester 8</option>
</select>
<select
  value={sortBy}
  onChange={(e) =>
    setSortBy(e.target.value)
  }
>

  <option value="latest">
    Latest
  </option>

  <option value="oldest">
    Oldest
  </option>

  <option value="question">
    Question Name
  </option>

  <option value="subject">
    Subject
  </option>

  <option value="difficulty">
    Difficulty
  </option>

</select>

<button
  className="reset-btn"
  onClick={() => {

    setSearch("");
    setSubjectFilter("All");
    setDifficultyFilter("All");
    setSemesterFilter("All");
    setSortBy("latest");

  }}
>

  Reset Filters

</button>
<div className="result-count">

  Showing

  <strong>

    {" "}
    {filteredQuestions.length}

  </strong>

  {" "}Question(s)

</div>
      </div>

      <div className="table-wrapper">

        <table>

          <thead>

            <tr>

              <th>#</th>

              <th>Question</th>

              <th>Subject</th>

              <th>Semester</th>

              <th>Difficulty</th>

              <th>Correct</th>

              <th>Actions</th>

            </tr>

          </thead>

          <tbody>

            {filteredQuestions.length === 0 ? (

              <tr>

                <td
                  colSpan="7"
                  className="no-data"
                >
                  No Questions Found
                </td>

              </tr>

            ) : (

              filteredQuestions.map(
                (question, index) => (

                  <tr key={question._id}>

                    <td>{index + 1}</td>

                    <td className="question-text">
                      {question.question}
                    </td>

                    <td>{question.subject}</td>

                    <td>{question.semester}</td>

                    <td>

                      <span
                        className={`difficulty ${question.difficulty.toLowerCase()}`}
                      >
                        {question.difficulty}
                      </span>

                    </td>

                    <td>
                    Option {Number(question.correctAnswer) + 1}
                      </td>

                    <td>

                      <button
                        className="edit-btn"
                        onClick={() =>
                          onEdit(question)
                        }
                      >
                        <FaEdit />
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() =>
                          onDelete(question._id)
                        }
                      >
                        <FaTrash />
                      </button>

                    </td>

                  </tr>

                )
              )

            )}

          </tbody>

        </table>

      </div>

    </div>

  );

}

export default QuestionTable;                     
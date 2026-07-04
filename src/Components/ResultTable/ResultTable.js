import React, { useMemo, useState } from "react";
import {
  FaSearch,
  FaEye,
  FaTrash,
} from "react-icons/fa";

import "./ResultTable.css";

function ResultTable({
  results,
  onView,
  onDelete,
}) {

  const [search, setSearch] = useState("");

const [subject, setSubject] = useState("All");

const [semester, setSemester] = useState("All");

const [grade, setGrade] = useState("All");

const [status, setStatus] = useState("All");

const [sortBy, setSortBy] = useState("Newest");

const subjects = [
  "All",
  ...new Set(
    results.map(
      (result) => result.subject
    )
  ),
];

const semesters = [
  "All",
  ...new Set(
    results.map(
      (result) => result.semester
    )
  ),
];

const grades = [
  "All",
  ...new Set(
    results.map(
      (result) => result.grade
    )
  ),
];


const filteredResults = useMemo(() => {

  let filtered = [...results];

  // Search
  filtered = filtered.filter((result) => {
    const keyword = search.toLowerCase();


    return (

      result.studentName
        .toLowerCase()
        .includes(keyword)

      ||

      result.rollNumber
        .toString()
        .includes(keyword)

    );

  });

  // Subject
  if (subject !== "All") {

    filtered = filtered.filter(
      (result) =>
        result.subject === subject
    );

  }

  // Semester
  if (semester !== "All") {

    filtered = filtered.filter(
      (result) =>
        result.semester === semester
    );

  }

  // Grade
  if (grade !== "All") {

    filtered = filtered.filter(
      (result) =>
        result.grade === grade
    );

  }

  // Status
  if (status !== "All") {

    filtered = filtered.filter(
      (result) =>
        result.status === status
    );

  }

  // Sorting

  switch (sortBy) {

    case "Percentage":

      filtered.sort(
        (a, b) =>
          b.percentage -
          a.percentage
      );

      break;

    case "Marks":

      filtered.sort(
        (a, b) =>
          b.marksObtained -
          a.marksObtained
      );

      break;

    case "Oldest":

      filtered.sort(
        (a, b) =>
          a.id - b.id
      );

      break;

    default:

      filtered.sort(
        (a, b) =>
          b.id - a.id
      );

  }

  return filtered;

}, [

  results,

  search,

  subject,

  semester,

  grade,

  status,

  sortBy,

]);

 
  return (

    <div className="result-table-container">
<div className="toolbar">

  <div className="search-box">
    <FaSearch />
    <input
      type="text"
      placeholder="Search Student..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  </div>

  {/* Subject */}
  <select
    value={subject}
    onChange={(e) => setSubject(e.target.value)}
  >
    {subjects.map((item) => (
      <option key={item} value={item}>
        {item}
      </option>
    ))}
  </select>

  {/* Semester */}
  <select
    value={semester}
    onChange={(e) => setSemester(e.target.value)}
  >
    {semesters.map((item) => (
      <option key={item} value={item}>
        {item}
      </option>
    ))}
  </select>

  {/* Grade */}
  <select
    value={grade}
    onChange={(e) => setGrade(e.target.value)}
  >
    {grades.map((item) => (
      <option key={item} value={item}>
        {item}
      </option>
    ))}
  </select>

  {/* Status */}
  <select
    value={status}
    onChange={(e) => setStatus(e.target.value)}
  >
    <option>All</option>
    <option>PASS</option>
    <option>FAIL</option>
  </select>

  {/* Sort */}
  <select
    value={sortBy}
    onChange={(e) => setSortBy(e.target.value)}
  >
    <option>Newest</option>
    <option>Oldest</option>
    <option>Marks</option>
    <option>Percentage</option>
  </select>

  {/* Reset */}
  <button
    className="reset-btn"
    onClick={() => {
      setSearch("");
      setSubject("All");
      setSemester("All");
      setGrade("All");
      setStatus("All");
      setSortBy("Newest");
    }}
  >
    Reset
  </button>

</div>
      <div className="result-counter">

  Showing

  <strong>

    {" "}
    {filteredResults.length}

  </strong>

  {" "}Result(s)

</div>

      <div className="table-wrapper">

        <table>

          <thead>

            <tr>

              <th>Name</th>

              <th>Roll No.</th>

              <th>Subject</th>

              <th>Marks</th>

              <th>Percentage</th>

              <th>Grade</th>

              <th>Status</th>

              <th>Date</th>

              <th>Actions</th>

            </tr>

          </thead>

          <tbody>

            {filteredResults.length === 0 ? (

              <tr>

                <td
                  colSpan="9"
                  className="no-results"
                >

                  No Results Found

                </td>

              </tr>

            ) : (

              filteredResults.map(
                (result) => (

                  <tr
                    key={result.id}
                  >

                    <td>
                      {result.studentName}
                    </td>

                    <td>
                      {result.rollNumber}
                    </td>

                    <td>
                      {result.subject}
                    </td>

                    <td>

                      {result.marksObtained}/
                      {result.totalMarks}

                    </td>

                    <td>

                      {result.percentage}%

                    </td>

                    <td>
                      {result.grade}
                    </td>

                    <td>

                      <span
                        className={
                          result.status ===
                          "PASS"
                            ? "status pass"
                            : "status fail"
                        }
                      >

                        {result.status}

                      </span>

                    </td>

                    <td>
                      {result.examDate}
                    </td>

                    <td>

                      <button
                        className="view-btn"
                        onClick={() =>
                          onView(result)
                        }
                      >

                        <FaEye />

                      </button>

                      <button
                        className="delete-btn"
                        onClick={() =>
                          onDelete(
                            result.id
                          )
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

export default ResultTable;
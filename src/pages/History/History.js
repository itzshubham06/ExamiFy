import React, { useEffect, useState } from "react";
import {
  FaSearch,
  FaTrash,
  FaFilter,
} from "react-icons/fa";

import {
  getData,
} from "../../utils/storage";
import api from "../../services/api";

import "./History.css";

function History() {

  const [history, setHistory] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");

  useEffect(() => {
    const loadHistory = async () => {
      try {
        const student = getData("loggedInStudent");
        if (student) {
          const response = await api.get("/results", {
            params: { rollNumber: student.rollNumber }
          });
          setHistory((response.data.results || []).map(r => ({ ...r, id: r._id || r.id })));
        }
      } catch (err) {
        console.error("Error loading history:", err);
      }
    };
    loadHistory();
  }, []);

  const deleteResult = async (id) => {
    const confirmDelete = window.confirm("Delete this result?");
    if (!confirmDelete) return;

    try {
      await api.delete(`/results/${id}`);
      setHistory(history.filter((item) => item.id !== id && item._id !== id));
    } catch (err) {
      console.error("Error deleting result:", err);
      alert("Failed to delete result record!");
    }
  };

  const clearHistory = async () => {
    if (window.confirm("Delete all result history?")) {
      try {
        // Delete each item since clear-all is admin-only, or just clear locally if restricted
        // Since students might not have admin rights for clear-all, let's delete them one-by-one or let them call clear-all
        await api.delete("/results/clear-all"); // if admin, this works. If not, fallback to deleting individually
        setHistory([]);
      } catch (err) {
        console.error("Error clearing history:", err);
        // Fallback: delete one by one
        try {
          for (const item of history) {
            await api.delete(`/results/${item.id}`);
          }
          setHistory([]);
        } catch (subErr) {
          alert("Failed to clear history completely.");
        }
      }
    }
  };

  const filteredHistory = history.filter((item) => {

    const subjectMatch =
      item.subject
        .toLowerCase()
        .includes(search.toLowerCase());

    const statusMatch =
      filter === "ALL"
        ? true
        : item.status === filter;

    return subjectMatch && statusMatch;

  });

  return (

    <div className="history-page">

      <h1>Result History</h1>

      <div className="history-controls">

        <div className="search-box">

          <FaSearch />

          <input
            type="text"
            placeholder="Search Subject..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

        </div>

        <div className="filter-box">

          <FaFilter />

          <select
            value={filter}
            onChange={(e) =>
              setFilter(e.target.value)
            }
          >

            <option value="ALL">
              All
            </option>

            <option value="PASS">
              Pass
            </option>

            <option value="FAIL">
              Fail
            </option>

          </select>

        </div>

        <button
          className="clear-btn"
          onClick={clearHistory}
        >
          Clear History
        </button>

      </div>

      <table>

        <thead>

          <tr>

            <th>Date</th>

            <th>Subject</th>

            <th>Marks</th>

            <th>Percentage</th>

            <th>Grade</th>

            <th>Status</th>

            <th>Delete</th>

          </tr>

        </thead>

        <tbody>

          {filteredHistory.length === 0 ? (

            <tr>

              <td
                colSpan="7"
                className="empty"
              >

                No Result Found

              </td>

            </tr>

          ) : (

            filteredHistory.map((item) => (

              <tr key={item.id}>

                <td>{item.examDate}</td>

                <td>{item.subject}</td>

                <td>
                  {item.marksObtained}/
                  {item.totalMarks}
                </td>

                <td>
                  {item.percentage}%
                </td>

                <td>{item.grade}</td>

                <td>

                  <span
                    className={
                      item.status === "PASS"
                        ? "pass"
                        : "fail"
                    }
                  >

                    {item.status}

                  </span>

                </td>

                <td>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      deleteResult(item.id)
                    }
                  >

                    <FaTrash />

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

export default History;
import React, { useEffect, useMemo, useState } from "react";

import DashboardCard from "../../Components/DashboardCard/DashboardCard";
import ResultTable from "../../Components/ResultTable/ResultTable";
import ResultDetailsModal from "../../Components/ResultDetailsModal/ResultDetailsModal";
import ResultsStatistics from "../../Components/ResultsStatistics/ResultsStatistics";
import ResultToolbar from "../../Components/ResultToolbar/ResultToolbar";

import {
  FaUsers,
  FaClipboardList,
  FaChartLine,
  FaCheckCircle,
} from "react-icons/fa";

import {
  getResultHistory,
} from "../../utils/storage";
import api from "../../services/api";

import "./StudentResults.css";

function StudentResults() {

  const [results, setResults] = useState([]);

  const [selectedResult, setSelectedResult] =
    useState(null);

  useEffect(() => {

    loadResults();

  }, []);

  const loadResults = async () => {

    const data = await getResultHistory();

    setResults(data);

  };

  const statistics = useMemo(() => {

    const totalResults = results.length;

    const uniqueStudents = new Set(
      results.map(
        (result) => result.rollNumber
      )
    ).size;

    const averagePercentage =
      totalResults === 0
        ? 0
        : (
            results.reduce(
              (sum, result) =>
                sum + result.percentage,
              0
            ) / totalResults
          ).toFixed(1);

    const passedStudents =
      results.filter(
        (result) =>
          result.status === "PASS"
      ).length;

    const passPercentage =
      totalResults === 0
        ? 0
        : (
            (passedStudents /
              totalResults) *
            100
          ).toFixed(1);

    return {
      totalResults,
      uniqueStudents,
      averagePercentage,
      passPercentage,
    };

  }, [results]);

  const handleDelete = async (id) => {

    const confirmDelete =
      window.confirm(
        "Delete this result?"
      );

    if (!confirmDelete) return;

    try {
      await api.delete(`/results/${id}`);
      setResults(results.filter((result) => result.id !== id && result._id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete result record!");
    }

  };
  const handleRefresh = () => {

    loadResults();

  };

  const handlePrint = () => {

    window.print();

  };

  const handleClear = async () => {

    if(window.confirm("Clear all student results?")){

        try {
          await api.delete("/results/clear-all");
          setResults([]);
        } catch (err) {
          console.error(err);
          alert("Failed to clear results!");
        }

    }

  };

const handleExport = () => {

    if(results.length===0){

        alert("No Results Available");

        return;

    }

    const headers = [

        "Student",

        "Roll Number",

        "Subject",

        "Marks",

        "Percentage",

        "Grade",

        "Status"

    ];

    const rows = results.map(result=>[

        result.studentName,

        result.rollNumber,

        result.subject,

        result.marksObtained,

        result.percentage,

        result.grade,

        result.status

    ]);

    const csv = [

        headers.join(","),

        ...rows.map(row=>row.join(","))

    ].join("\n");

    const blob = new Blob(

        [csv],

        {

            type:"text/csv"

        }

    );

    const url = URL.createObjectURL(blob);

    const link=document.createElement("a");

    link.href=url;

    link.download="StudentResults.csv";

    link.click();

};


  return (

    <div className="student-results">

      <div className="results-header">

        <h1>
          Student Results
        </h1>

        <p>
          View and manage all
          submitted examination
          results.
        </p>

      </div>

      <section className="stats-grid">

        <DashboardCard
          title="Students"
          value={
            statistics.uniqueStudents
          }
          icon={<FaUsers />}
          color="#2563EB"
        />

        <DashboardCard
          title="Results"
          value={
            statistics.totalResults
          }
          icon={<FaClipboardList />}
          color="#16A34A"
        />

        <DashboardCard
          title="Average"
          value={`${statistics.averagePercentage}%`}
          icon={<FaChartLine />}
          color="#F59E0B"
        />

        <DashboardCard
          title="Pass Rate"
          value={`${statistics.passPercentage}%`}
          icon={<FaCheckCircle />}
          color="#16A34A"
        />

      </section><ResultsStatistics results={results} />

<ResultDetailsModal
    result={selectedResult}
    onClose={() => setSelectedResult(null)}
/>

      <ResultTable
        results={results}
        onView={setSelectedResult}
        onDelete={handleDelete}
      />

<ResultToolbar
    onRefresh={handleRefresh}
    onExport={handleExport}
    onPrint={handlePrint}
    onClear={handleClear}
/>


      

    </div>

  );

}

export default StudentResults;
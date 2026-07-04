import React from "react";

import "./Statistics.css";
import { useState } from "react";

import StatisticsToolbar
from "../../Components/StatisticsToolbar/StatisticsToolbar";

import StatisticsCards from "../../Components/StatisticsCards/StatisticsCards";
import SubjectPerformanceChart from "../../Components/SubjectPerformanceChart/SubjectPerformanceChart";
import SemesterPerformanceChart from "../../Components/SemesterPerformanceChart/SemesterPerformanceChart";
import DifficultyChart from "../../Components/DifficultyChart/DifficultyChart";
import PassFailChart from "../../Components/PassFailChart/PassFailChart";
import ReportCards from "../../Components/ReportCards/ReportCards";

import { useEffect } from "react";

import {
  getQuestions,
} from "../../services/questionService";
import {
  getExams,
} from "../../utils/examStorage";
import {
  getResultHistory,
} from "../../utils/storage";

import {
  getDashboardStatistics,
  getSubjectStatistics,
  getSemesterStatistics,
  getDifficultyStatistics,
  getPassFailStatistics,
  getAnalyticsReport,
} from "../../utils/statistics";

function Statistics() {

  const [dashboardStatistics, setDashboardStatistics] = useState({
    totalStudents: 0,
    totalResults: 0,
    totalQuestions: 0,
    totalExams: 0,
    passedStudents: 0,
    failedStudents: 0,
    passPercentage: 0,
    failPercentage: 0,
    averagePercentage: 0,
  });
  const [subjectStatistics, setSubjectStatistics] = useState([]);
  const [semesterStatistics, setSemesterStatistics] = useState([]);
  const [difficultyStatistics, setDifficultyStatistics] = useState([]);
  const [passFailStatistics, setPassFailStatistics] = useState([]);
  const [analytics, setAnalytics] = useState({
    topStudent: null,
    lowestStudent: null,
    distribution: [],
    dashboard: {},
    subjects: [],
  });

  useEffect(() => {
    const loadStatsData = async () => {
      try {
        const questionsResponse = await getQuestions({ limit: 1000 });
        const questions = questionsResponse.data.questions || [];

        const exams = await getExams();

        const results = await getResultHistory();

        setDashboardStatistics(getDashboardStatistics(questions, exams, results));
        setSubjectStatistics(getSubjectStatistics(results));
        setSemesterStatistics(getSemesterStatistics(results));
        setDifficultyStatistics(getDifficultyStatistics(questions));
        setPassFailStatistics(getPassFailStatistics(results));
        setAnalytics(getAnalyticsReport(questions, exams, results));
      } catch (err) {
        console.error("Error loading statistics data:", err);
      }
    };

    loadStatsData();
  }, []);

  const [lastUpdated, setLastUpdated] = useState( new Date().toLocaleString());
  const refreshStatistics = () => {

  setLastUpdated(
    new Date().toLocaleString()
  );

  window.location.reload();

};

const printDashboard = () => {

  window.print();

};

const exportStatistics = () => {

  const dashboard = dashboardStatistics;

  const csv = [

    ["Metric","Value"],

    ["Total Students",dashboard.totalStudents],

    ["Total Exams",dashboard.totalExams],

    ["Total Questions",dashboard.totalQuestions],

    ["Total Results",dashboard.totalResults],

    ["Average Score",dashboard.averagePercentage],

    ["Pass Percentage",dashboard.passPercentage],

    ["Fail Percentage",dashboard.failPercentage],

  ];

  const content = csv
    .map(row => row.join(","))
    .join("\n");

  const blob = new Blob(
    [content],
    {
      type:"text/csv"
    }
  );

  const url =
    URL.createObjectURL(blob);

  const link =
    document.createElement("a");

  link.href=url;

  link.download="Statistics.csv";

  link.click();

};

  return (

    <div className="statistics-page">

      {/* Header */}

      <div className="statistics-header">

        <h1>
          Engineering College Analytics Dashboard
        </h1>

        <p>

          Online Examination System Administration

        </p>

      </div>
      <StatisticsToolbar

lastUpdated={lastUpdated}

onRefresh={refreshStatistics}

onExport={exportStatistics}

onPrint={printDashboard}

/>

      {/* KPI Cards */}

      <StatisticsCards
        statistics={dashboardStatistics}
      />

      {/* Performance Charts */}

      <section className="chart-grid">

        <SubjectPerformanceChart
          data={subjectStatistics}
        />

        <SemesterPerformanceChart
          data={semesterStatistics}
        />

      </section>

      {/* Analytics Charts */}

      <section className="chart-grid">

        <DifficultyChart
          data={difficultyStatistics}
        />

        <PassFailChart
          data={passFailStatistics}
        />

      </section>

      {/* Report Cards */}

      <ReportCards
        analytics={analytics}
      />

    </div>

  );

}

export default Statistics;
import React, { useMemo } from "react";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts";

import DashboardCard from "../DashboardCard/DashboardCard";

import {
  FaUsers,
  FaChartLine,
  FaArrowUp,
  FaArrowDown,
} from "react-icons/fa";

import "./ResultsStatistics.css";

function ResultsStatistics({ results }) {

  const statistics = useMemo(() => {

    const totalStudents = new Set(
      results.map(result => result.rollNumber)
    ).size;

    const average =
      results.length === 0
        ? 0
        : (
            results.reduce(
              (sum, result) =>
                sum + result.percentage,
              0
            ) / results.length
          ).toFixed(1);

    const highest =
      results.length === 0
        ? 0
        : Math.max(
            ...results.map(
              result => result.percentage
            )
          );

    const lowest =
      results.length === 0
        ? 0
        : Math.min(
            ...results.map(
              result => result.percentage
            )
          );

    const pass =
      results.filter(
        result => result.status === "PASS"
      ).length;

    const fail =
      results.filter(
        result => result.status === "FAIL"
      ).length;

    return {
      totalStudents,
      average,
      highest,
      lowest,
      pass,
      fail,
    };

  }, [results]);

  const pieData = [

    {
      name: "Pass",
      value: statistics.pass,
    },

    {
      name: "Fail",
      value: statistics.fail,
    },

  ];

  const barData = results.map(result => ({
    name: result.studentName,
    Percentage: result.percentage,
  }));

  return (

    <div className="results-statistics">

      <div className="statistics-cards">

        

        <DashboardCard
          title="Highest"
          value={`${statistics.highest}%`}
          icon={<FaArrowUp />}
          color="#F59E0B"
        />

        <DashboardCard
          title="Lowest"
          value={`${statistics.lowest}%`}
          icon={<FaArrowDown />}
          color="#DC2626"
        />

      </div>

      <div className="charts-grid">

        <div className="chart-card">

          <h3>Pass vs Fail</h3>

          <ResponsiveContainer
            width="100%"
            height={320}
          >

            <PieChart>

              <Pie
                data={pieData}
                dataKey="value"
                outerRadius={110}
                label
              >

                <Cell fill="#16A34A" />

                <Cell fill="#DC2626" />

              </Pie>

              <Tooltip />

              <Legend />

            </PieChart>

          </ResponsiveContainer>

        </div>

        <div className="chart-card">

          <h3>Student Performance</h3>

          <ResponsiveContainer
            width="100%"
            height={320}
          >

            <BarChart data={barData}>

              <CartesianGrid strokeDasharray="3 3"/>

              <XAxis dataKey="name"/>

              <YAxis/>

              <Tooltip/>

              <Legend/>

              <Bar
                dataKey="Percentage"
                fill="#2563EB"
              />

            </BarChart>

          </ResponsiveContainer>

        </div>

      </div>

    </div>

  );

}

export default ResultsStatistics;
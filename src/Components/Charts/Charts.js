import React from "react";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from "recharts";

import "./Charts.css";

function Charts({ result }) {

  const pieData = [
    {
      name: "Correct",
      value: result.correct,
    },
    {
      name: "Wrong",
      value: result.wrong,
    },
    {
      name: "Unanswered",
      value: result.unanswered,
    },
  ];

  const barData = [
    {
      name: "Performance",
      Correct: result.correct,
      Wrong: result.wrong,
      Unanswered: result.unanswered,
    },
  ];

  const COLORS = [
    "#16A34A",
    "#DC2626",
    "#F59E0B",
  ];

  return (

    <div className="charts-container">

      <div className="chart-card">

        <h2>Answer Distribution</h2>

        <ResponsiveContainer
          width="100%"
          height={320}
        >

          <PieChart>

            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              outerRadius={110}
              dataKey="value"
              label
            >

              {pieData.map((entry, index) => (

                <Cell
                  key={index}
                  fill={COLORS[index]}
                />

              ))}

            </Pie>

            <Tooltip />

          </PieChart>

        </ResponsiveContainer>

      </div>

      <div className="chart-card">

        <h2>Performance Overview</h2>

        <ResponsiveContainer
          width="100%"
          height={320}
        >

          <BarChart data={barData}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="name" />

            <YAxis />

            <Tooltip />

            <Legend />

            <Bar
              dataKey="Correct"
              fill="#16A34A"
            />

            <Bar
              dataKey="Wrong"
              fill="#DC2626"
            />

            <Bar
              dataKey="Unanswered"
              fill="#F59E0B"
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

    </div>

  );

}

export default Charts;
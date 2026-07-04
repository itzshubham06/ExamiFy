import React from "react";

import {
  ResponsiveContainer,
  ComposedChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  Bar,
  Line,
} from "recharts";

import "./SemesterPerformanceChart.css";

function CustomTooltip({ active, payload, label }) {

  if (!active || !payload || !payload.length) {
    return null;
  }

  return (
    <div className="semester-tooltip">

      <h4>{label}</h4>

      <p>
        Students :
        <strong> {payload[0].value}</strong>
      </p>

      <p>
        Average :
        <strong> {payload[1].value}%</strong>
      </p>

    </div>
  );

}

function SemesterPerformanceChart({ data }) {

  if (!data || data.length === 0) {

    return (

      <div className="semester-chart-card">

        <h2>Semester Performance</h2>

        <div className="chart-empty">

          No semester statistics available.

        </div>

      </div>

    );

  }

  return (

    <div className="semester-chart-card">

      <h2>Semester-wise Performance</h2>

      <ResponsiveContainer
        width="100%"
        height={380}
      >

        <ComposedChart
          data={data}
        >

          <CartesianGrid
            strokeDasharray="3 3"
          />

          <XAxis
            dataKey="semester"
          />

          <YAxis />

          <Tooltip
            content={<CustomTooltip />}
          />

          <Legend />

          <Bar
            dataKey="students"
            fill="#2563EB"
            name="Students"
            radius={[6,6,0,0]}
          />

          <Line
            type="monotone"
            dataKey="averagePercentage"
            stroke="#F59E0B"
            strokeWidth={3}
            dot={{
              r:5
            }}
            name="Average %"
          />

        </ComposedChart>

      </ResponsiveContainer>

    </div>

  );

}

export default SemesterPerformanceChart;
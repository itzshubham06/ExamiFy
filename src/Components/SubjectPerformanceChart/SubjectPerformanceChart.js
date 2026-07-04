import React from "react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

import "./SubjectPerformanceChart.css";

function CustomTooltip({ active, payload, label }) {

  if (!active || !payload || !payload.length) {
    return null;
  }

  return (
    <div className="subject-tooltip">

      <h4>{label}</h4>

      <p>
        Average :
        <strong>
          {" "}
          {payload[0].value}%
        </strong>
      </p>

      <p>
        Students :
        <strong>
          {" "}
          {payload[1].value}
        </strong>
      </p>

    </div>
  );
}

function SubjectPerformanceChart({ data }) {

  if (!data || data.length === 0) {

    return (

      <div className="chart-card">

        <h2>Subject Performance</h2>

        <div className="chart-empty">

          No subject statistics available.

        </div>

      </div>

    );

  }

  return (

    <div className="chart-card">

      <h2>Subject-wise Performance</h2>

      <ResponsiveContainer
        width="100%"
        height={380}
      >

        <BarChart
          data={data}
          margin={{
            top: 20,
            right: 20,
            left: 0,
            bottom: 5,
          }}
        >

          <CartesianGrid
            strokeDasharray="3 3"
          />

          <XAxis
            dataKey="subject"
          />

          <YAxis />

          <Tooltip
            content={<CustomTooltip />}
          />

          <Legend />

          <Bar
            dataKey="averagePercentage"
            fill="#2563EB"
            radius={[6, 6, 0, 0]}
            name="Average %"
          />

          <Bar
            dataKey="totalStudents"
            fill="#16A34A"
            radius={[6, 6, 0, 0]}
            name="Students"
          />

        </BarChart>

      </ResponsiveContainer>

    </div>

  );

}

export default SubjectPerformanceChart;
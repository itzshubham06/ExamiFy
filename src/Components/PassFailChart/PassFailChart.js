import React from "react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

import "./PassFailChart.css";

const COLORS = ["#16A34A", "#DC2626"];

function PassFailChart({ data }) {

  if (!data || data.length === 0) {
    return (
      <div className="passfail-card">
        <h2>Pass / Fail Analysis</h2>

        <div className="chart-empty">
          No Result Data Available
        </div>
      </div>
    );
  }

  const total = data.reduce(
    (sum, item) => sum + item.value,
    0
  );

  const pass =
    data.find((item) => item.name === "Pass")
      ?.value || 0;

  const fail =
    data.find((item) => item.name === "Fail")
      ?.value || 0;

  const passPercentage =
    total === 0
      ? 0
      : ((pass / total) * 100).toFixed(1);

  const failPercentage =
    total === 0
      ? 0
      : ((fail / total) * 100).toFixed(1);

  return (

    <div className="passfail-card">

      <h2>Pass / Fail Analytics</h2>

      <ResponsiveContainer
        width="100%"
        height={360}
      >

        <PieChart>

          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius={120}
            label
          >

            {data.map((entry, index) => (

              <Cell
                key={index}
                fill={COLORS[index]}
              />

            ))}

          </Pie>

          <Tooltip />

          <Legend />

        </PieChart>

      </ResponsiveContainer>

      <div className="passfail-summary">

        <div className="summary-card pass">

          <h3>Passed</h3>

          <h1>{pass}</h1>

          <p>{passPercentage}%</p>

        </div>

        <div className="summary-card fail">

          <h3>Failed</h3>

          <h1>{fail}</h1>

          <p>{failPercentage}%</p>

        </div>

      </div>

    </div>

  );

}

export default PassFailChart;
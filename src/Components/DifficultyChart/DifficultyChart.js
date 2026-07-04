import React from "react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

import "./DifficultyChart.css";

const COLORS = [
  "#16A34A",
  "#F59E0B",
  "#DC2626",
];

function DifficultyChart({ data }) {

  if (!data || data.length === 0) {
    return (
      <div className="difficulty-card">
        <h2>Difficulty Analysis</h2>

        <div className="chart-empty">
          No Questions Available
        </div>
      </div>
    );
  }

  return (

    <div className="difficulty-card">

      <h2>Question Difficulty Analysis</h2>

      <ResponsiveContainer
        width="100%"
        height={380}
      >

        <PieChart>

          <Pie
            data={data}
            dataKey="questions"
            nameKey="difficulty"
            outerRadius={130}
            label
          >

            {data.map((entry, index) => (

              <Cell
                key={index}
                fill={
                  COLORS[
                    index % COLORS.length
                  ]
                }
              />

            ))}

          </Pie>

          <Tooltip />

          <Legend />

        </PieChart>

      </ResponsiveContainer>

      <div className="difficulty-summary">

        {data.map((item) => (

          <div
            key={item.difficulty}
            className="difficulty-box"
          >

            <h3>{item.difficulty}</h3>

            <p>{item.questions} Questions</p>

          </div>

        ))}

      </div>

    </div>

  );

}

export default DifficultyChart;
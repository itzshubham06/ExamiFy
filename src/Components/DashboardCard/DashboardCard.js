import React from "react";
import "./DashboardCard.css";

function DashboardCard({
  title,
  value,
  icon,
  color = "#2563EB",
}) {
  return (
    <div
      className="dashboard-card"
      style={{
        borderTop: `5px solid ${color}`,
      }}
    >
      <div
        className="dashboard-card-icon"
        style={{
          backgroundColor: color,
        }}
      >
        {icon}
      </div>

      <div className="dashboard-card-content">
        <h2>{value}</h2>
        <p>{title}</p>
      </div>
    </div>
  );
}

export default DashboardCard;
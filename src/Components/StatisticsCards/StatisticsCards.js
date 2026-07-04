import React from "react";

import {
  FaUsers,
  FaClipboardList,
  FaQuestionCircle,
  FaBook,
  FaChartLine,
  FaCheckCircle,
  FaTimesCircle,
} from "react-icons/fa";

import DashboardCard from "../DashboardCard/DashboardCard";

import "./StatisticsCards.css";

function StatisticsCards({ statistics }) {

  if (!statistics) return null;

  const cards = [

    {
      title: "Total Students",
      value: statistics.totalStudents,
      icon: <FaUsers />,
      color: "#2563EB",
    },

    {
      title: "Total Exams",
      value: statistics.totalExams,
      icon: <FaBook />,
      color: "#16A34A",
    },

    {
      title: "Total Questions",
      value: statistics.totalQuestions,
      icon: <FaQuestionCircle />,
      color: "#F59E0B",
    },

    {
      title: "Total Results",
      value: statistics.totalResults,
      icon: <FaClipboardList />,
      color: "#7C3AED",
    },

    {
      title: "Average Score",
      value: `${statistics.averagePercentage}%`,
      icon: <FaChartLine />,
      color: "#0EA5E9",
    },

    {
      title: "Pass Percentage",
      value: `${statistics.passPercentage}%`,
      icon: <FaCheckCircle />,
      color: "#16A34A",
    },

    {
      title: "Fail Percentage",
      value: `${statistics.failPercentage}%`,
      icon: <FaTimesCircle />,
      color: "#DC2626",
    },

  ];

  return (

    <section className="statistics-cards">

      {cards.map((card, index) => (

        <DashboardCard
          key={index}
          title={card.title}
          value={card.value}
          icon={card.icon}
          color={card.color}
        />

      ))}

    </section>

  );

}

export default StatisticsCards;
import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FaPrint,
  FaHistory,
  FaEye,
  FaHome,
} from "react-icons/fa";
import "./ResultActions.css";

function ResultActions() {

  const navigate = useNavigate();

  const printResult = () => {
    window.print();
  };

  return (

    <div className="actions-grid">

      <button onClick={printResult}>
        <FaPrint />
        Print
      </button>

      <button onClick={() => navigate("/review")}>
        <FaEye />
        Review Answers
      </button>

      <button onClick={() => navigate("/history")}>
        <FaHistory />
        Result History
      </button>

      <button onClick={() => navigate("/")}>
        <FaHome />
        Home
      </button>

    </div>

  );

}

export default ResultActions;
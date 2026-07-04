import React from "react";
import {
  FaSyncAlt,
  FaFileCsv,
  FaPrint,
} from "react-icons/fa";

import "./StatisticsToolbar.css";

function StatisticsToolbar({
  onRefresh,
  onExport,
  onPrint,
  lastUpdated,
}) {

  return (

    <div className="statistics-toolbar">

      <div className="toolbar-left">

        <span>
          Last Updated :
          <strong> {lastUpdated}</strong>
        </span>

      </div>

      <div className="toolbar-right">

        <button
          className="refresh-btn"
          onClick={onRefresh}
        >
          <FaSyncAlt />
          Refresh
        </button>

        <button
          className="export-btn"
          onClick={onExport}
        >
          <FaFileCsv />
          Export CSV
        </button>

        <button
          className="print-btn"
          onClick={onPrint}
        >
          <FaPrint />
          Print
        </button>

      </div>

    </div>

  );

}

export default StatisticsToolbar;
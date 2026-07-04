import React from "react";
import {
    FaSyncAlt,
    FaTrash,
    FaFileCsv,
    FaPrint
} from "react-icons/fa";

import "./ResultToolbar.css";

function ResultToolbar({

    onRefresh,
    onClear,
    onExport,
    onPrint

}) {

    return (

        <div className="result-toolbar">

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

            <button
                className="clear-btn"
                onClick={onClear}
            >
                <FaTrash />
                Clear Results
            </button>

        </div>

    );

}

export default ResultToolbar;
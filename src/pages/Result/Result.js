import React from "react";

import ResultCard from "../../Components/ResultCard/ResultCard";
import CircularProgress from "../../Components/CircularProgress/CircularProgress";
import ResultSummary from "../../Components/ResultSummary/ResultSummary";
import GradeCard from "../../Components/GradeCard/GradeCard";
import ResultActions from "../../Components/ResultActions/ResultActions";
import Charts from "../../Components/Charts/Charts";

import { getData } from "../../utils/storage";

function Result() {

  const result = getData("currentResult");

  return (

    <div style={{padding:"30px"}}>

     <div className="result-page">

  <CircularProgress
    percentage={result.percentage}
    marks={result.marksObtained}
    totalMarks={result.totalMarks}
  />

  <GradeCard result={result} />

  <ResultSummary result={result} />
  <Charts result={result} />

  <ResultCard result={result} />

  <ResultActions />

</div>

    </div>

  );

}

export default Result;
import React, { useEffect, useState } from "react";
import { FaClock } from "react-icons/fa";
import "./Timer.css";

function Timer({ duration, onTimeUp }) {
  const [timeLeft, setTimeLeft] = useState(duration);

  useEffect(() => {
    if (timeLeft <= 0) {
      onTimeUp();
      return;
    }

    const interval = setInterval(() => {
      setTimeLeft((prevTime) => prevTime - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timeLeft, onTimeUp]);

  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;

  const format = (value) => value.toString().padStart(2, "0");

  const warning = timeLeft <= 300;

  return (
    <div className={`timer ${warning ? "warning" : ""}`}>
      <FaClock className="timer-icon" />

      <span>
        {format(hours)} :
        {format(minutes)} :
        {format(seconds)}
      </span>
    </div>
  );
}

export default Timer;
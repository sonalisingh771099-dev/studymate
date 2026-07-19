import Navbar from "../components/Navbar"; 
import { useState, useEffect } from "react";

function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval;

    if (isRunning) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning]);

  const formatTime = () => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    return `${String(hrs).padStart(2, "0")}:
            ${String(mins).padStart(2, "0")}:
            ${String(secs).padStart(2, "0")}`;
  };

  const startTimer = () => {
    setIsRunning(true);
  };

  const pauseTimer = () => {
    setIsRunning(false);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setSeconds(0);
  };

  return (
    <div className="timer-page">

      <h1 className="timer-title">
        ⏱ Study Timer
      </h1>

      <div className="timer-circle">
        {formatTime()}
      </div>

      <div className="timer-buttons">

        <button
          className="start-btn"
          onClick={startTimer}
        >
          Start
        </button>

        <button
          className="pause-btn"
          onClick={pauseTimer}
        >
          Pause
        </button>

        <button
          className="reset-btn"
          onClick={resetTimer}
        >
          Reset
        </button>

      </div>

      <div className="session-card">
        <h3>Total Study Time</h3>
        <p>{formatTime()}</p>
      </div>

    </div>
  );
}

export default Timer;
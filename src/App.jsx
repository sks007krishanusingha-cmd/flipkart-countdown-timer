import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [inputTime, setInputTime] = useState(60);
  const [seconds, setSeconds] = useState(60);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval;

    if (isRunning && seconds > 0) {
      interval = setInterval(() => {
        setSeconds((prev) => prev - 1);
      }, 1000);
    }

    if (seconds === 0) {
      setIsRunning(false);
    }

    return () => clearInterval(interval);
  }, [isRunning, seconds]);

  const formatTime = (time) => {
    const hrs = String(Math.floor(time / 3600)).padStart(2, "0");
    const mins = String(Math.floor((time % 3600) / 60)).padStart(2, "0");
    const secs = String(time % 60).padStart(2, "0");

    return `${hrs}:${mins}:${secs}`;
  };

  

  return (
    <div className="container">
      <h1>Flipkart Offer Countdown</h1>

      {!isRunning && seconds === inputTime && (
        <input
          type="number"
          placeholder="Enter Time (seconds)"
          value={inputTime}
          onChange={(e) => {
            const value = Number(e.target.value);
            setInputTime(value);
            setSeconds(value);
          }}
        />
      )}

      {seconds > 0 ? (
   <h2
  style={{
    color:
      seconds > inputTime * 0.7
        ? "#3b82f6"
        : seconds > inputTime * 0.4
        ? "#facc15"
        : seconds > inputTime * 0.15
        ? "#f97316"
        : "#ef4444",
    textShadow: "0 0 20px currentColor",
    transition: "all .5s",
  }}
>
  {formatTime(seconds)}
</h2>
      ) : (
        <h2 className="offer">🎉 Offer is Online! 🎉</h2>
      )}

      <div className="buttons">
        <button
          onClick={() => {
            setSeconds(inputTime);
            setIsRunning(true);
          }}
        >
          Start
        </button>

        <button onClick={() => setIsRunning(false)}>
          Stop
        </button>

        <button
          onClick={() => {
            setIsRunning(false);
            setSeconds(inputTime);
          }}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default App;
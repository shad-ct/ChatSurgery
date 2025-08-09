// src/ScoreMeter.tsx

import React from "react";

interface ScoreMeterProps {
  label: string;
  score: number;
  explanation: string;
}

const ScoreMeter: React.FC<ScoreMeterProps> = ({
  label,
  score,
  explanation,
}) => {
  const getBarColor = (percentage: number) => {
    if (percentage < 40) return "#ff6b6b"; // Red
    if (percentage < 75) return "#feca57"; // Yellow
    return "#48dbfb"; // Green
  };

  return (
    <div className="card">
      <h3>{label}</h3>
      <div className="score-meter">
        <div className="score-bar-container">
          <div
            className="score-bar"
            style={{ width: `${score}%`, backgroundColor: getBarColor(score) }}
          />
        </div>
        <span className="score-value">{score}%</span>
      </div>
      <p className="explanation-text">{explanation}</p>
    </div>
  );
};

export default ScoreMeter;

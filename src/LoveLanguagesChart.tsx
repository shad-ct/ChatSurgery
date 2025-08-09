// src/LoveLanguagesChart.tsx

import React from "react";

interface LoveLanguagesProps {
  data: {
    [key: string]: number;
  };
}

const LoveLanguagesChart: React.FC<LoveLanguagesProps> = ({ data }) => {
  const formatLabel = (key: string) => {
    return key.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());
  };

  return (
    <div className="love-languages-chart">
      {Object.entries(data).map(([key, value]) => (
        <div className="chart-row" key={key}>
          <div className="chart-label">{formatLabel(key)}</div>
          <div className="chart-bar-container">
            <div className="chart-bar" style={{ width: `${value}%` }}>
              {value}%
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default LoveLanguagesChart;

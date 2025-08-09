// src/ResultCard.tsx

import React from "react";

interface ResultCardProps {
  title: string;
  value: string;
  emoji?: string;
}

const ResultCard: React.FC<ResultCardProps> = ({ title, value, emoji }) => {
  return (
    <div className="card">
      <h3>
        {emoji} {title}
      </h3>
      <p>{value}</p>
    </div>
  );
};

export default ResultCard;

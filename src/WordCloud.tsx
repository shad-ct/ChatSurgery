// src/WordCloud.tsx

import React from "react";

interface WordCloudProps {
  keywords: string[];
}

const WordCloud: React.FC<WordCloudProps> = ({ keywords }) => {
  return (
    <div className="word-cloud">
      {keywords.map((keyword, index) => (
        <span key={index} className={`word word-${index % 3}`}>
          {keyword}
        </span>
      ))}
    </div>
  );
};

export default WordCloud;

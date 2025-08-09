// src/MoodTimeline.tsx

import React from "react";

interface MoodTimelineProps {
  timeline: {
    time_segment: string;
    mood: string;
  }[];
}

const MoodTimeline: React.FC<MoodTimelineProps> = ({ timeline }) => {
  return (
    <div className="mood-timeline">
      {timeline.map((item, index) => (
        <div className="timeline-item" key={index}>
          <div className="timeline-dot"></div>
          {index < timeline.length - 1 && (
            <div className="timeline-connector"></div>
          )}
          <div className="timeline-content">
            <span className="timeline-segment">{item.time_segment}:</span>
            <span className="timeline-mood">{item.mood}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MoodTimeline;

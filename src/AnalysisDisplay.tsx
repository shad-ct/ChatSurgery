// src/AnalysisDisplay.tsx

import React from "react";
import { AnalysisResult } from "./App";
import ResultCard from "./ResultCard";
import ScoreMeter from "./ScoreMeter";
import LoveLanguagesChart from "./LoveLanguagesChart";
import WordCloud from "./WordCloud";
import MoodTimeline from "./MoodTimeline";

interface AnalysisDisplayProps {
  analysisData: AnalysisResult;
}

const AnalysisDisplay: React.FC<AnalysisDisplayProps> = ({ analysisData }) => {
  return (
    <div className="analysis-grid">
      <ResultCard
        title="Relationship Status"
        value={analysisData.relationship_status}
        emoji="❤️‍🩹"
      />
      <ScoreMeter
        label="Compatibility Score"
        score={analysisData.compatibility_score.score}
        explanation={analysisData.compatibility_score.explanation}
      />
      <ScoreMeter
        label="Flirt-O-Meter"
        score={analysisData.flirt_o_meter.percentage}
        explanation={analysisData.flirt_o_meter.description}
      />
      <ResultCard
        title="Emotional Support"
        value={analysisData.emotional_support}
        emoji="🫂"
      />
      <ResultCard
        title="Movie Tagline"
        value={`"${analysisData.movie_tagline}"`}
        emoji="🎬"
      />
      <ResultCard
        title="Relationship Advice"
        value={analysisData.relationship_advice}
        emoji="💡"
      />
      <div className="card large-card">
        <h3>Love Languages Breakdown</h3>
        <LoveLanguagesChart data={analysisData.love_languages_breakdown} />
      </div>
      <div className="card">
        <h3>Top Keywords</h3>
        <WordCloud keywords={analysisData.word_cloud_keywords} />
      </div>
      <ResultCard
        title="Who Texts First?"
        value={analysisData.who_texts_first_more_often}
        emoji="📱"
      />
      <div className="card large-card">
        <h3>Mood Timeline</h3>
        <MoodTimeline timeline={analysisData.mood_timeline} />
      </div>
      <ResultCard
        title="Emoji Personalities"
        value={analysisData.emoji_personality_breakdown}
        emoji="😂"
      />
      <ResultCard
        title="Awkward Silence Tracker"
        value={`${analysisData.awkward_silence_tracker.longest_gap} (Caused by: ${analysisData.awkward_silence_tracker.gap_caused_by})`}
        emoji="⏳"
      />
      <ResultCard
        title="Inside Jokes"
        value={
          analysisData.inside_joke_detector.join(", ") ||
          "None detected... yet!"
        }
        emoji="🤫"
      />
      <ResultCard
        title="Suggested GIF/Meme"
        value={analysisData.gif_meme_suggestion}
        emoji="🖼️"
      />
    </div>
  );
};

export default AnalysisDisplay;

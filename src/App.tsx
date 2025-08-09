// src/App.tsx

import React, { useState } from "react";
import ImageUpload from "./ImageUpload";
import AnalysisDisplay from "./AnalysisDisplay";
import { mockApiResponse } from "./mockApi";
import "./styles.css";

// Define the structure of the analysis JSON object with TypeScript
export interface AnalysisResult {
  relationship_status: string;
  emotional_support: string;
  who_texts_first_more_often: string;
  emoji_personality_breakdown: string;
  compatibility_score: {
    score: number;
    explanation: string;
  };
  movie_tagline: string;
  relationship_advice: string;
  flirt_o_meter: {
    percentage: number;
    description: string;
  };
  word_cloud_keywords: string[];
  awkward_silence_tracker: {
    longest_gap: string;
    gap_caused_by: string;
  };
  mood_timeline: {
    time_segment: string;
    mood: string;
  }[];
  gif_meme_suggestion: string;
  inside_joke_detector: string[];
  love_languages_breakdown: {
    words_of_affirmation: number;
    quality_time: number;
    acts_of_service: number;
    gifts: number;
    physical_touch: number;
  };
}

function App() {
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const handleImageUpload = (file: File) => {
    setIsLoading(true);
    setAnalysis(null);
    setError(null);
    setImagePreview(URL.createObjectURL(file));

    // Simulate API call to Gemini
    setTimeout(() => {
      // In a real app, you would send the 'file' to your backend here.
      // For this example, we'll just use the mock response.
      console.log(`Analyzing ${file.name}...`);

      // Simulate a potential error
      if (file.name.includes("error")) {
        setError("Oops! My circuits got crossed. Try a different screenshot?");
        setIsLoading(false);
      } else {
        setAnalysis(mockApiResponse);
        setIsLoading(false);
      }
    }, 2500); // Simulate network delay
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>💬 Chat Relationship Analyzer</h1>
        <p>
          Upload a screenshot of a chat and get some playful, AI-powered
          insights!
        </p>
      </header>

      <main>
        <ImageUpload onImageUpload={handleImageUpload} loading={isLoading} />

        {isLoading && <div className="loader">Analyzing... 🕵️‍♀️</div>}

        {error && <div className="error-message">{error}</div>}

        {analysis && imagePreview && (
          <div className="results-container">
            <div className="uploaded-image-container">
              <h3>Your Screenshot</h3>
              <img src={imagePreview} alt="Uploaded chat screenshot" />
            </div>
            <AnalysisDisplay analysisData={analysis} />
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>
          Powered by Gemini. For entertainment purposes only. Don't break up
          over a bot.
        </p>
      </footer>
    </div>
  );
}

export default App;

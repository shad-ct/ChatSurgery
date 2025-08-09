// src/mockApi.ts
import { AnalysisResult } from "./App";

export const mockApiResponse: AnalysisResult = {
  relationship_status: "Definitely Vibing™",
  emotional_support:
    "A solid 50/50 split between roasting and genuine encouragement. Perfectly balanced.",
  who_texts_first_more_often:
    "Looks like Person A is the conversation starter, but Person B is the designated 'lol' responder.",
  emoji_personality_breakdown:
    "Person A: The Classics (😂, 👍, ❤️). Person B: The Spice Rack (💀, ✨, 🤠).",
  compatibility_score: {
    score: 88,
    explanation:
      "Like peanut butter and jelly, if the jelly was occasionally replaced with hot sauce just to keep things interesting.",
  },
  movie_tagline:
    "They came, they texted, they left each other on read for two hours.",
  relationship_advice:
    "Keep up the meme warfare, it's clearly your strongest love language. Maybe ask a question that can't be answered with 'haha' next time.",
  flirt_o_meter: {
    percentage: 75,
    description:
      "The tension is so thick you could cut it with a virtual knife. Are you two gonna make plans or just keep saying 'we should!' forever?",
  },
  word_cloud_keywords: [
    "omg",
    "literally",
    "the dog",
    "for real",
    "dinner?",
    "lol",
    "NO WAY",
  ],
  awkward_silence_tracker: {
    longest_gap: "4 hours, 12 minutes",
    gap_caused_by:
      "what we're officially calling a 'critical snack emergency'.",
  },
  mood_timeline: [
    { time_segment: "Start of Chat", mood: "Casual & Catching Up" },
    { time_segment: "Middle", mood: "Rapid-Fire Joke Escalation" },
    { time_segment: "End", mood: "Vague Future Planning" },
  ],
  gif_meme_suggestion:
    "The 'Homer Simpson backing into the bushes' GIF would have been *perfect* after that last comment.",
  inside_joke_detector: [
    "The 'sentient lamppost' incident",
    "That time with the seagull",
  ],
  love_languages_breakdown: {
    words_of_affirmation: 25,
    quality_time: 35,
    acts_of_service: 5,
    gifts: 5,
    physical_touch: 30,
  },
};

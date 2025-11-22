export enum RubricBand {
  First = "First Band (12-15)",
  Second = "Second Band (10-11)",
  Third = "Third Band (7-9)",
  Fourth = "Fourth Band (5-6)",
  Fifth = "Fifth Band (0-4)"
}

export interface GradingResult {
  score: number;
  band: RubricBand;
  summary: string;
  criteria: {
    content: {
      score: number; // 0-10 scale representation for internal chart
      feedback: string;
    };
    grammar: {
      score: number;
      feedback: string;
    };
    coherence: {
      score: number;
      feedback: string;
    };
    format: {
      score: number;
      feedback: string;
    };
  };
  improvements: string[];
  correctedSnippet?: string; // A small example of a corrected sentence
  revisedEssay: string; // Full revised version
  modelEssay: string; // A perfect example essay
}

export interface EssayInput {
  topicDescription: string;
  topicImage?: string; // Base64
  essayText: string;
  essayImage?: string; // Base64
}
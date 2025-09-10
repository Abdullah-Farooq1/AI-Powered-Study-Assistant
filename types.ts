
export interface Flashcard {
  question: string;
  answer: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
}

export interface AnalyticsData {
  studyTime: { day: string; hours: number }[];
  quizScores: { subject: string; score: number }[];
  flashcardPerformance: {
    total: number;
    correct: number;
    incorrect: number;
  };
}

export enum SummaryLevel {
    Short = 'short, concise paragraph',
    Medium = 'medium-length summary with key points',
    Detailed = 'detailed, comprehensive summary',
}

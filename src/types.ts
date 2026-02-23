// Language types
export type Language = 'en' | 'fr' | 'ar';

// Game theme/category types
export type Theme = 
  | 'general'
  | 'science'
  | 'history'
  | 'geography'
  | 'sports'
  | 'music'
  | 'movies'
  | 'literature'
  | 'art'
  | 'technology';

// Difficulty types
export type Difficulty = 'easy' | 'medium' | 'hard';

// Question type
export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: string;
  theme: Theme;
  difficulty: Difficulty;
}

// Player type
export interface Player {
  id: string;
  name: string;
  score: number;
  answers: {
    [questionId: string]: {
      answer: string;
      isCorrect: boolean;
      timeTaken: number; // in seconds
    };
  };
}

// Game state type
export interface GameState {
  players: [Player, Player];
  currentQuestion: Question | null;
  currentQuestionIndex: number;
  totalQuestions: number;
  status: 'waiting' | 'playing' | 'finished';
  round: number;
  timer: number;
  theme: Theme;
  difficulty: Difficulty;
}

// Game configuration type
export interface GameConfig {
  theme: Theme;
  difficulty: Difficulty;
  numberOfQuestions: number;
  timerPerQuestion: number; // in seconds
  language: Language;
}
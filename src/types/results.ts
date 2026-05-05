export interface UserAnswer {
  questionId: string;
  userAnswer: string | string[] | boolean | Record<string, string>;
  isCorrect: boolean;
  pointsEarned: number;
}

export interface QuizResult {
  id: string;
  bookId: string;
  bookTitle: string;
  date: string;
  totalQuestions: number;
  correctAnswers: number;
  totalPoints: number;
  earnedPoints: number;
  percentage: number;
  passed: boolean;
  timeSpent: number;
  answers: UserAnswer[];
}

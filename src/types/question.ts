export type QuestionType = 'single_choice' | 'multiple_choice' | 'true_false' | 'matching' | 'ordering';

export interface Option {
  id: string;
  text: string;
}

export interface MatchingPair {
  id: string;
  left: string;
  right: string;
}

export interface OrderingItem {
  id: string;
  text: string;
}

interface BaseQuestion {
  id: string;
  type: QuestionType;
  text: string;
  arabicQuote?: string | null;
  explanation?: string;
  points: number;
}

export interface SingleChoiceQuestion extends BaseQuestion {
  type: 'single_choice';
  options: Option[];
  correctAnswer: string;
}

export interface MultipleChoiceQuestion extends BaseQuestion {
  type: 'multiple_choice';
  options: Option[];
  correctAnswers: string[];
}

export interface TrueFalseQuestion extends BaseQuestion {
  type: 'true_false';
  correctAnswer: boolean;
}

export interface MatchingQuestion extends BaseQuestion {
  type: 'matching';
  pairs: MatchingPair[];
}

export interface OrderingQuestion extends BaseQuestion {
  type: 'ordering';
  items: OrderingItem[];
  correctOrder: string[];
}

export type Question =
  | SingleChoiceQuestion
  | MultipleChoiceQuestion
  | TrueFalseQuestion
  | MatchingQuestion
  | OrderingQuestion;

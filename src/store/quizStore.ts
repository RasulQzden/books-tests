import { create } from 'zustand';
import type { Question } from '../types/question';
import type { UserAnswer, QuizResult } from '../types/results';
import { checkAnswer, calculateResults } from '../utils/scoring';
import { saveQuizResult, generateId } from '../utils/storage';

interface QuizState {
  currentBookId: string | null;
  currentBookTitle: string;
  questions: Question[];
  currentQuestionIndex: number;
  answers: Map<string, UserAnswer>;
  isStarted: boolean;
  isFinished: boolean;
  startTime: number | null;
  passingScore: number;

  startQuiz: (bookId: string, bookTitle: string, questions: Question[], passingScore: number) => void;
  submitAnswer: (questionId: string, userAnswer: UserAnswer['userAnswer']) => void;
  nextQuestion: () => void;
  prevQuestion: () => void;
  finishQuiz: () => QuizResult;
  resetQuiz: () => void;
  getCurrentAnswer: (questionId: string) => UserAnswer | undefined;
}

export const useQuizStore = create<QuizState>((set, get) => ({
  currentBookId: null,
  currentBookTitle: '',
  questions: [],
  currentQuestionIndex: 0,
  answers: new Map(),
  isStarted: false,
  isFinished: false,
  startTime: null,
  passingScore: 85,

  startQuiz: (bookId, bookTitle, questions, passingScore) => {
    set({
      currentBookId: bookId,
      currentBookTitle: bookTitle,
      questions,
      currentQuestionIndex: 0,
      answers: new Map(),
      isStarted: true,
      isFinished: false,
      startTime: Date.now(),
      passingScore,
    });
  },

  submitAnswer: (questionId, userAnswer) => {
    const { questions, answers } = get();
    const question = questions.find((q) => q.id === questionId);
    if (!question) return;

    const { isCorrect, pointsEarned } = checkAnswer(question, userAnswer);
    const newAnswers = new Map(answers);
    newAnswers.set(questionId, {
      questionId,
      userAnswer,
      isCorrect,
      pointsEarned,
    });
    set({ answers: newAnswers });
  },

  nextQuestion: () => {
    const { currentQuestionIndex, questions } = get();
    if (currentQuestionIndex < questions.length - 1) {
      set({ currentQuestionIndex: currentQuestionIndex + 1 });
    }
  },

  prevQuestion: () => {
    const { currentQuestionIndex } = get();
    if (currentQuestionIndex > 0) {
      set({ currentQuestionIndex: currentQuestionIndex - 1 });
    }
  },

  finishQuiz: () => {
    const { currentBookId, currentBookTitle, questions, answers, startTime, passingScore } = get();
    const timeSpent = startTime ? Math.round((Date.now() - startTime) / 1000) : 0;
    const { correctAnswers, totalPoints, earnedPoints, percentage } = calculateResults(questions, answers);

    const result: QuizResult = {
      id: generateId(),
      bookId: currentBookId!,
      bookTitle: currentBookTitle,
      date: new Date().toISOString(),
      totalQuestions: questions.length,
      correctAnswers,
      totalPoints,
      earnedPoints,
      percentage,
      passed: percentage >= passingScore,
      timeSpent,
      answers: Array.from(answers.values()),
    };

    saveQuizResult(result);
    set({ isFinished: true });
    return result;
  },

  resetQuiz: () => {
    set({
      currentBookId: null,
      currentBookTitle: '',
      questions: [],
      currentQuestionIndex: 0,
      answers: new Map(),
      isStarted: false,
      isFinished: false,
      startTime: null,
    });
  },

  getCurrentAnswer: (questionId) => {
    return get().answers.get(questionId);
  },
}));

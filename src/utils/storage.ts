import type { QuizResult } from '../types/results';

const HISTORY_KEY = 'quiz_history';

export function getQuizHistory(): QuizResult[] {
  try {
    const data = localStorage.getItem(HISTORY_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveQuizResult(result: QuizResult): void {
  const history = getQuizHistory();
  history.unshift(result);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}

export function getQuizResultById(id: string): QuizResult | undefined {
  return getQuizHistory().find((r) => r.id === id);
}

export function clearHistory(): void {
  localStorage.removeItem(HISTORY_KEY);
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2);
}

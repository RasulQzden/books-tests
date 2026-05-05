import type { Question } from './question';

export interface Quiz {
  bookId: string;
  version: number;
  questions: Question[];
}

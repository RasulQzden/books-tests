import type { Quiz } from '../../types/quiz';
import haiyah from './haiyah-ibn-abi-dawud.json';
import usulsunna from './usulsunna-ahmad.json';
import usulsunnahIbnAbiZamanin from './usulsunnah-ibnabizamanin.json';

const quizzes: Record<string, Quiz> = {
  'haiyah-ibn-abi-dawud': haiyah as unknown as Quiz,
  'usulsunna-ahmad': usulsunna as unknown as Quiz,
  'usulsunnah-ibnabizamanin': usulsunnahIbnAbiZamanin as unknown as Quiz,
};

export function getQuizByBookId(bookId: string): Quiz | undefined {
  return quizzes[bookId];
}

export default quizzes;

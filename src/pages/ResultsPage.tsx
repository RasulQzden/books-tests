import { useParams, Link, useNavigate } from 'react-router-dom';
import { getQuizResultById } from '../utils/storage';
import { getQuizByBookId } from '../data/quizzes';
import type { Book } from '../types/book';
import booksData from '../data/books.json';
import ScoreCircle from '../components/results/ScoreCircle';
import AnswerReview from '../components/results/AnswerReview';

const books: Book[] = booksData as Book[];

export default function ResultsPage() {
  const { resultId } = useParams<{ resultId: string }>();
  const navigate = useNavigate();
  const result = resultId ? getQuizResultById(resultId) : undefined;

  if (!result) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-text mb-4">Результат не найден</h2>
        <Link to="/" className="text-primary-600 dark:text-primary-400 hover:underline">Вернуться к каталогу</Link>
      </div>
    );
  }

  const quiz = getQuizByBookId(result.bookId);
  const book = books.find((b) => b.id === result.bookId);
  const minutes = Math.floor(result.timeSpent / 60);
  const seconds = result.timeSpent % 60;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="bg-surface rounded-2xl shadow-lg p-8 text-center border border-border">
        <h2 className="text-2xl font-bold text-text mb-2">{result.bookTitle}</h2>
        <p className="text-text-secondary mb-8">Результаты теста</p>

        <ScoreCircle percentage={result.percentage} passed={result.passed} />

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8 mb-8">
          <div className="bg-surface-secondary rounded-xl p-4 border border-border">
            <p className="text-2xl font-bold text-text m-0">{result.correctAnswers}</p>
            <p className="text-xs text-text-muted m-0 mt-1">Верных из {result.totalQuestions}</p>
          </div>
          <div className="bg-surface-secondary rounded-xl p-4 border border-border">
            <p className="text-2xl font-bold text-text m-0">{result.earnedPoints}</p>
            <p className="text-xs text-text-muted m-0 mt-1">Баллов из {result.totalPoints}</p>
          </div>
          <div className="bg-surface-secondary rounded-xl p-4 border border-border">
            <p className="text-2xl font-bold text-text m-0">{minutes}:{seconds.toString().padStart(2, '0')}</p>
            <p className="text-xs text-text-muted m-0 mt-1">Время</p>
          </div>
          <div className="bg-surface-secondary rounded-xl p-4 border border-border">
            <p className="text-2xl font-bold text-text m-0">{result.percentage}%</p>
            <p className="text-xs text-text-muted m-0 mt-1">Результат</p>
          </div>
        </div>

        {/* Answer review */}
        {quiz && book && (
          <AnswerReview questions={quiz.questions} answers={result.answers} book={book} />
        )}

        <div className="flex flex-col sm:flex-row gap-3 mt-8">
          {result.passed && (
            <button
              onClick={() => navigate(`/certificate/${result.id}`)}
              className="flex-1 py-3 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-500 text-white font-bold rounded-xl cursor-pointer border-0 shadow-md transition-all"
            >
              Получить сертификат
            </button>
          )}
          <button
            onClick={() => navigate(`/quiz/${result.bookId}`)}
            className="flex-1 py-3 bg-gradient-to-r from-primary-500 to-primary-700 text-white font-bold rounded-xl cursor-pointer border-0 shadow-md transition-all"
          >
            Пройти ещё раз
          </button>
          <Link
            to="/"
            className="flex-1 py-3 border-2 border-border text-text font-bold rounded-xl text-center no-underline hover:bg-surface-secondary transition-all"
          >
            К каталогу
          </Link>
        </div>
      </div>
    </div>
  );
}

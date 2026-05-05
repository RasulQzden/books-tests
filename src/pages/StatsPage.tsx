import { Link } from 'react-router-dom';
import type { Book } from '../types/book';
import booksData from '../data/books.json';
import { getQuizHistory } from '../utils/storage';
import { getAllReadingProgress } from '../utils/reading';

const books: Book[] = booksData as Book[];

export default function StatsPage() {
  const history = getQuizHistory();
  const readingProgress = getAllReadingProgress();

  // General stats
  const totalBooks = books.length;
  const booksWithTests = new Set(history.map((r) => r.bookId)).size;
  const booksReading = readingProgress.length;
  const booksFinishedReading = readingProgress.filter(
    (p) => p.totalPages && p.currentPage >= p.totalPages
  ).length;

  const totalTests = history.length;
  const passedTests = history.filter((r) => r.passed).length;
  const avgScore = totalTests > 0
    ? Math.round(history.reduce((sum, r) => sum + r.percentage, 0) / totalTests)
    : 0;

  // Per-book stats
  const bookStats = books.map((book) => {
    const bookHistory = history.filter((r) => r.bookId === book.id);
    const reading = readingProgress.find((p) => p.bookId === book.id);
    const bestScore = bookHistory.length > 0 ? Math.max(...bookHistory.map((r) => r.percentage)) : null;
    const passed = bookHistory.some((r) => r.passed);
    const readingPercent = reading && reading.totalPages
      ? Math.round((reading.currentPage / reading.totalPages) * 100)
      : null;

    return { book, bookHistory, reading, bestScore, passed, readingPercent, attempts: bookHistory.length };
  });

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold text-text mb-6">Статистика</h2>

      {/* Overview cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
        <div className="bg-surface rounded-xl p-5 border border-border text-center">
          <p className="text-3xl font-bold text-primary-600 dark:text-primary-400 m-0">{totalBooks}</p>
          <p className="text-xs text-text-muted m-0 mt-1">Всего книг</p>
        </div>
        <div className="bg-surface rounded-xl p-5 border border-border text-center">
          <p className="text-3xl font-bold text-blue-600 dark:text-blue-400 m-0">{booksReading}</p>
          <p className="text-xs text-text-muted m-0 mt-1">Читаем</p>
        </div>
        <div className="bg-surface rounded-xl p-5 border border-border text-center">
          <p className="text-3xl font-bold text-green-600 dark:text-green-400 m-0">{passedTests}</p>
          <p className="text-xs text-text-muted m-0 mt-1">Тестов сдано</p>
        </div>
        <div className="bg-surface rounded-xl p-5 border border-border text-center">
          <p className="text-3xl font-bold text-gold-500 m-0">{avgScore}%</p>
          <p className="text-xs text-text-muted m-0 mt-1">Средний балл</p>
        </div>
      </div>

      {/* Per-book details */}
      <h3 className="text-lg font-bold text-text mb-4">По книгам</h3>
      <div className="space-y-4">
        {bookStats.map(({ book, bestScore, passed, readingPercent, attempts }) => (
          <Link key={book.id} to={`/book/${book.id}`} className="block no-underline">
            <div className="bg-surface rounded-xl p-5 border border-border hover:shadow-md transition-all">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center text-white font-bold shrink-0">
                  {book.title.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-text m-0">{book.title}</h4>
                  <p className="text-sm text-text-secondary m-0 mt-0.5">{book.author}</p>

                  <div className="flex flex-wrap gap-3 mt-3">
                    {/* Reading progress */}
                    {readingPercent !== null ? (
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-2 bg-surface-secondary rounded-full overflow-hidden">
                          <div
                            className="h-full bg-blue-500 rounded-full transition-all"
                            style={{ width: `${readingPercent}%` }}
                          />
                        </div>
                        <span className="text-xs text-text-muted">
                          {readingPercent === 100 ? 'Прочитано' : `${readingPercent}% прочитано`}
                        </span>
                      </div>
                    ) : (
                      <span className="text-xs text-text-muted">Не начато чтение</span>
                    )}

                    {/* Test results */}
                    {attempts > 0 ? (
                      <div className="flex items-center gap-2">
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                          passed
                            ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400'
                            : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-400'
                        }`}>
                          Лучший: {bestScore}%
                        </span>
                        <span className="text-xs text-text-muted">{attempts} попыт.</span>
                      </div>
                    ) : (
                      <span className="text-xs text-text-muted">Тест не сдавался</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {totalTests === 0 && booksReading === 0 && (
        <div className="text-center py-12 text-text-muted">
          <p className="mb-4">Пока нет данных. Начните читать книги и проходить тесты!</p>
          <Link to="/" className="text-primary-600 dark:text-primary-400 hover:underline">Перейти к каталогу</Link>
        </div>
      )}
    </div>
  );
}

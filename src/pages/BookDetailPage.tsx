import { useParams, useNavigate, Link } from 'react-router-dom';
import type { Book } from '../types/book';
import booksData from '../data/books.json';
import ArabicText from '../components/ui/ArabicText';
import { getQuizHistory } from '../utils/storage';
import { getReadingProgress } from '../utils/reading';

const books: Book[] = booksData as Book[];

const difficultyLabels: Record<string, string> = {
  easy: 'Лёгкий',
  medium: 'Средний',
  hard: 'Сложный',
};

export default function BookDetailPage() {
  const { bookId } = useParams<{ bookId: string }>();
  const navigate = useNavigate();
  const book = books.find((b) => b.id === bookId);

  if (!book) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-text mb-4">Книга не найдена</h2>
        <Link to="/" className="text-primary-600 dark:text-primary-400 hover:underline">Вернуться к каталогу</Link>
      </div>
    );
  }

  const history = getQuizHistory().filter((r) => r.bookId === book.id);
  const bestResult = history.length > 0 ? Math.max(...history.map((r) => r.percentage)) : null;
  const readingProgress = getReadingProgress(book.id);

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Link to="/" className="inline-flex items-center gap-1 text-primary-600 dark:text-primary-400 hover:text-primary-700 text-sm mb-6 no-underline">
        &larr; Назад к каталогу
      </Link>

      <div className="bg-surface rounded-2xl shadow-lg overflow-hidden border border-border">
        {/* Header */}
        <div className="bg-gradient-to-br from-primary-600 to-primary-800 dark:from-primary-700 dark:to-primary-900 p-8 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-4 left-4 w-20 h-20 border border-white/30 rounded-full" />
            <div className="absolute bottom-4 right-4 w-32 h-32 border border-white/20 rounded-full" />
            <div className="absolute top-1/2 left-1/4 w-40 h-40 border border-white/5 rotate-45" />
          </div>
          {book.titleArabic && (
            <ArabicText className="!text-white/90 !text-3xl !bg-transparent !border-0 !p-0 !m-0 block mb-4">
              {book.titleArabic}
            </ArabicText>
          )}
          <h2 className="text-2xl font-bold text-white m-0 mb-2">{book.title}</h2>
          <p className="text-white/70 m-0">{book.author}</p>
        </div>

        <div className="p-6 sm:p-8">
          {/* Description */}
          <div className="mb-8">
            <h3 className="text-lg font-bold text-text mb-3">О книге</h3>
            <div className="text-text-secondary leading-relaxed whitespace-pre-line">
              {book.descriptionFull || book.description}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
            <div className="bg-surface-secondary rounded-xl p-4 text-center border border-border">
              <p className="text-2xl font-bold text-primary-600 dark:text-primary-400 m-0">{book.totalQuestions}</p>
              <p className="text-xs text-text-muted m-0 mt-1">Вопросов</p>
            </div>
            <div className="bg-surface-secondary rounded-xl p-4 text-center border border-border">
              <p className="text-2xl font-bold text-primary-600 dark:text-primary-400 m-0">~{book.estimatedTime}</p>
              <p className="text-xs text-text-muted m-0 mt-1">Минут</p>
            </div>
            <div className="bg-surface-secondary rounded-xl p-4 text-center border border-border">
              <p className="text-2xl font-bold text-primary-600 dark:text-primary-400 m-0">{book.passingScore}%</p>
              <p className="text-xs text-text-muted m-0 mt-1">Для сертификата</p>
            </div>
            <div className="bg-surface-secondary rounded-xl p-4 text-center border border-border">
              <p className="text-lg font-bold text-primary-600 dark:text-primary-400 m-0">{difficultyLabels[book.difficulty]}</p>
              <p className="text-xs text-text-muted m-0 mt-1">Сложность</p>
            </div>
          </div>

          {/* Best result & reading progress */}
          {(bestResult !== null || readingProgress) && (
            <div className="flex flex-wrap gap-3 mb-8">
              {bestResult !== null && (
                <div className={`flex items-center gap-2 px-4 py-2 rounded-xl border ${
                  bestResult >= book.passingScore
                    ? 'border-green-300 bg-green-50 dark:border-green-800 dark:bg-green-900/30'
                    : 'border-yellow-300 bg-yellow-50 dark:border-yellow-800 dark:bg-yellow-900/30'
                }`}>
                  <span className="text-sm font-medium text-text">Лучший результат:</span>
                  <span className={`font-bold ${bestResult >= book.passingScore ? 'text-green-600 dark:text-green-400' : 'text-yellow-600 dark:text-yellow-400'}`}>
                    {bestResult}%
                  </span>
                </div>
              )}
              {readingProgress && (
                <div className="flex items-center gap-2 px-4 py-2 rounded-xl border border-blue-300 bg-blue-50 dark:border-blue-800 dark:bg-blue-900/30">
                  <span className="text-sm font-medium text-text">Чтение:</span>
                  <span className="font-bold text-blue-600 dark:text-blue-400">
                    стр. {readingProgress.currentPage}{readingProgress.totalPages ? ` / ${readingProgress.totalPages}` : ''}
                  </span>
                </div>
              )}
            </div>
          )}

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-8">
            {book.tags.map((tag) => (
              <span key={tag} className="text-xs px-3 py-1 rounded-full bg-primary-50 dark:bg-primary-900/40 text-primary-700 dark:text-primary-300">
                {tag}
              </span>
            ))}
          </div>

          {/* Action buttons */}
          <div className="space-y-3">
            <button
              onClick={() => navigate(`/quiz/${book.id}`)}
              className="w-full py-4 bg-gradient-to-r from-primary-500 to-primary-700 hover:from-primary-600 hover:to-primary-800 text-white font-bold text-lg rounded-xl cursor-pointer border-0 shadow-lg shadow-primary-500/20 hover:shadow-primary-500/40 transition-all"
            >
              Начать тест
            </button>

            {book.pdfFile && (
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => navigate(`/read/${book.id}`)}
                  className="py-3 bg-surface-secondary hover:bg-border text-text font-medium rounded-xl cursor-pointer border border-border transition-all flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  {readingProgress ? 'Продолжить чтение' : 'Читать книгу'}
                </button>
                <a
                  href={book.pdfFile}
                  download
                  className="py-3 bg-surface-secondary hover:bg-border text-text font-medium rounded-xl border border-border transition-all flex items-center justify-center gap-2 no-underline"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Скачать PDF
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

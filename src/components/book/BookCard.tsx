import { Link } from 'react-router-dom';
import type { Book } from '../../types/book';

const difficultyLabels: Record<string, string> = {
  easy: 'Лёгкий',
  medium: 'Средний',
  hard: 'Сложный',
};

const difficultyColors: Record<string, string> = {
  easy: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400',
  medium: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-400',
  hard: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400',
};

export default function BookCard({ book }: { book: Book }) {
  return (
    <Link to={`/book/${book.id}`} className="block no-underline group">
      <div className="bg-surface rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden border border-border">
        <div className="bg-gradient-to-br from-primary-600 to-primary-800 dark:from-primary-700 dark:to-primary-900 h-40 flex items-center justify-center p-4 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-2 left-2 w-16 h-16 border border-white/30 rounded-full" />
            <div className="absolute bottom-2 right-2 w-24 h-24 border border-white/20 rounded-full" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border border-white/10 rotate-45" />
          </div>
          {book.titleArabic && (
            <p dir="rtl" lang="ar" className="text-white/90 text-2xl font-[Amiri] m-0 relative z-10 drop-shadow-lg">
              {book.titleArabic}
            </p>
          )}
        </div>

        <div className="p-5">
          <h3 className="text-lg font-bold text-text m-0 mb-1 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
            {book.title}
          </h3>
          <p className="text-sm text-text-secondary m-0 mb-3">{book.author}</p>
          <p className="text-sm text-text-secondary m-0 mb-4 line-clamp-2">{book.description}</p>

          <div className="flex items-center gap-2 flex-wrap">
            <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${difficultyColors[book.difficulty]}`}>
              {difficultyLabels[book.difficulty]}
            </span>
            <span className="text-xs px-2.5 py-1 rounded-full bg-surface-secondary text-text-secondary">
              {book.totalQuestions} вопросов
            </span>
            <span className="text-xs px-2.5 py-1 rounded-full bg-surface-secondary text-text-secondary">
              ~{book.estimatedTime} мин
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

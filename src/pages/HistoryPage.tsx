import { Link } from 'react-router-dom';
import { getQuizHistory } from '../utils/storage';

export default function HistoryPage() {
  const history = getQuizHistory();

  if (history.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-text mb-4">История пуста</h2>
        <p className="text-text-secondary mb-6">Вы ещё не прошли ни одного теста</p>
        <Link
          to="/"
          className="inline-block px-6 py-3 bg-primary-600 text-white font-bold rounded-xl no-underline hover:bg-primary-700 transition-colors"
        >
          Перейти к каталогу
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold text-text mb-6">История тестов</h2>

      <div className="space-y-3">
        {history.map((result) => {
          const date = new Date(result.date);
          const minutes = Math.floor(result.timeSpent / 60);
          const seconds = result.timeSpent % 60;

          return (
            <Link key={result.id} to={`/results/${result.id}`} className="block no-underline">
              <div className="bg-surface rounded-xl shadow-md hover:shadow-lg transition-all p-5 flex items-center gap-4 border border-border">
                <div
                  className={`w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-lg shrink-0 ${
                    result.passed ? 'bg-gradient-to-br from-primary-500 to-primary-700' : 'bg-gradient-to-br from-red-500 to-red-700'
                  }`}
                >
                  {result.percentage}%
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-text m-0 truncate">{result.bookTitle}</h3>
                  <p className="text-sm text-text-secondary m-0 mt-1">
                    {date.toLocaleDateString('ru-RU')} &middot; {minutes}:{seconds.toString().padStart(2, '0')} &middot;
                    {' '}{result.correctAnswers}/{result.totalQuestions} верных
                  </p>
                </div>
                <div className="shrink-0">
                  {result.passed ? (
                    <span className="text-xs px-3 py-1 rounded-full bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400 font-medium">
                      Пройден
                    </span>
                  ) : (
                    <span className="text-xs px-3 py-1 rounded-full bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400 font-medium">
                      Не пройден
                    </span>
                  )}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

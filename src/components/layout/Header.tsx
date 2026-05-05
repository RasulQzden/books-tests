import { Link, useLocation } from 'react-router-dom';
import { useThemeStore } from '../../store/themeStore';

export default function Header() {
  const location = useLocation();
  const { theme, toggleTheme } = useThemeStore();
  const isQuizPage = location.pathname.startsWith('/quiz/');

  return (
    <header className="bg-surface border-b border-border backdrop-blur-sm sticky top-0 z-40">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 no-underline">
          <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-md">
            K
          </div>
          <div>
            <h1 className="text-base font-bold leading-tight m-0 text-text">Тесты по книгам</h1>
            <p className="text-xs text-text-muted m-0">Проверь свои знания</p>
          </div>
        </Link>

        <div className="flex items-center gap-2">
          {!isQuizPage && (
            <nav className="flex gap-1 mr-2">
              {[
                { to: '/', label: 'Каталог' },
                { to: '/stats', label: 'Статистика' },
                { to: '/history', label: 'История' },
              ].map(({ to, label }) => (
                <Link
                  key={to}
                  to={to}
                  className={`text-sm no-underline px-3 py-1.5 rounded-lg transition-all ${
                    location.pathname === to
                      ? 'bg-primary-500 text-white shadow-sm'
                      : 'text-text-secondary hover:text-text hover:bg-surface-secondary'
                  }`}
                >
                  {label}
                </Link>
              ))}
            </nav>
          )}

          <button
            onClick={toggleTheme}
            className="w-9 h-9 rounded-lg bg-surface-secondary hover:bg-border flex items-center justify-center cursor-pointer border border-border transition-all"
            title={theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'}
          >
            {theme === 'dark' ? (
              <svg className="w-4.5 h-4.5 text-gold-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
              </svg>
            ) : (
              <svg className="w-4.5 h-4.5 text-text-secondary" fill="currentColor" viewBox="0 0 20 20">
                <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

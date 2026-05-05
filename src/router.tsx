import { createHashRouter } from 'react-router-dom';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import BookDetailPage from './pages/BookDetailPage';
import QuizPage from './pages/QuizPage';
import ResultsPage from './pages/ResultsPage';
import CertificatePage from './pages/CertificatePage';
import HistoryPage from './pages/HistoryPage';
import StatsPage from './pages/StatsPage';
import ReaderPage from './pages/ReaderPage';

export const router = createHashRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'book/:bookId', element: <BookDetailPage /> },
      { path: 'quiz/:bookId', element: <QuizPage /> },
      { path: 'results/:resultId', element: <ResultsPage /> },
      { path: 'certificate/:resultId', element: <CertificatePage /> },
      { path: 'history', element: <HistoryPage /> },
      { path: 'stats', element: <StatsPage /> },
      { path: 'read/:bookId', element: <ReaderPage /> },
      {
        path: '*',
        element: (
          <div className="max-w-3xl mx-auto px-4 py-20 text-center">
            <h2 className="text-2xl font-bold text-text mb-4">Страница не найдена</h2>
            <a href="#/" className="text-primary-600 dark:text-primary-400 hover:underline">На главную</a>
          </div>
        ),
      },
    ],
  },
]);

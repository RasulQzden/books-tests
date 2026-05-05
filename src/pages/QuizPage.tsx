import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuizStore } from '../store/quizStore';
import { getQuizByBookId } from '../data/quizzes';
import type { Book } from '../types/book';
import booksData from '../data/books.json';
import QuestionCard from '../components/quiz/QuestionCard';
import ProgressBar from '../components/ui/ProgressBar';

const books: Book[] = booksData as Book[];

export default function QuizPage() {
  const { bookId } = useParams<{ bookId: string }>();
  const navigate = useNavigate();
  const {
    isStarted,
    questions,
    currentQuestionIndex,
    startQuiz,
    submitAnswer,
    nextQuestion,
    prevQuestion,
    finishQuiz,
    getCurrentAnswer,
    resetQuiz,
  } = useQuizStore();

  const book = books.find((b) => b.id === bookId);

  useEffect(() => {
    if (!bookId || !book) return;
    const quiz = getQuizByBookId(bookId);
    if (quiz && !isStarted) {
      startQuiz(bookId, book.title, quiz.questions, book.passingScore);
    }
  }, [bookId]);

  if (!book || questions.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-text mb-4">Тест не найден</h2>
        <button
          onClick={() => navigate('/')}
          className="text-primary-600 dark:text-primary-400 hover:underline cursor-pointer bg-transparent border-0 text-base"
        >
          Вернуться к каталогу
        </button>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const currentAnswer = getCurrentAnswer(currentQuestion.id);
  const isLastQuestion = currentQuestionIndex === questions.length - 1;
  const hasAnswer = currentAnswer !== undefined;

  const handleFinish = () => {
    const result = finishQuiz();
    resetQuiz();
    navigate(`/results/${result.id}`);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-text m-0">{book.title}</h2>
          <button
            onClick={() => {
              if (confirm('Вы уверены, что хотите выйти? Прогресс будет потерян.')) {
                resetQuiz();
                navigate('/');
              }
            }}
            className="text-sm text-text-muted hover:text-red-500 cursor-pointer bg-transparent border-0 transition-colors"
          >
            Выйти
          </button>
        </div>
        <ProgressBar current={currentQuestionIndex + 1} total={questions.length} />
      </div>

      <QuestionCard
        question={currentQuestion}
        currentAnswer={currentAnswer}
        onAnswer={(answer) => submitAnswer(currentQuestion.id, answer)}
      />

      <div className="flex justify-between mt-6">
        <button
          onClick={prevQuestion}
          disabled={currentQuestionIndex === 0}
          className="px-6 py-3 rounded-xl border-2 border-border text-text font-medium disabled:opacity-30 disabled:cursor-not-allowed hover:border-text-muted cursor-pointer bg-surface transition-all"
        >
          &larr; Назад
        </button>

        {isLastQuestion ? (
          <button
            onClick={handleFinish}
            disabled={!hasAnswer}
            className="px-8 py-3 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-500 text-white font-bold disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer border-0 shadow-lg shadow-gold-500/20 transition-all"
          >
            Завершить тест
          </button>
        ) : (
          <button
            onClick={nextQuestion}
            disabled={!hasAnswer}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-primary-500 to-primary-700 hover:from-primary-600 hover:to-primary-800 text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer border-0 shadow-md transition-all"
          >
            Далее &rarr;
          </button>
        )}
      </div>
    </div>
  );
}

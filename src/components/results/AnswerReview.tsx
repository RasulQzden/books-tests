import type { Question, SingleChoiceQuestion, MultipleChoiceQuestion, TrueFalseQuestion, MatchingQuestion, OrderingQuestion } from '../../types/question';
import type { UserAnswer } from '../../types/results';
import type { Book } from '../../types/book';
import ArabicText from '../ui/ArabicText';

interface Props {
  questions: Question[];
  answers: UserAnswer[];
  book: Book;
}

function getCorrectAnswerText(question: Question): string {
  switch (question.type) {
    case 'single_choice': {
      const q = question as SingleChoiceQuestion;
      return q.options.find((o) => o.id === q.correctAnswer)?.text || '';
    }
    case 'multiple_choice': {
      const q = question as MultipleChoiceQuestion;
      return q.correctAnswers.map((id) => q.options.find((o) => o.id === id)?.text).filter(Boolean).join(', ');
    }
    case 'true_false': {
      const q = question as TrueFalseQuestion;
      return q.correctAnswer ? 'Верно' : 'Неверно';
    }
    case 'matching': {
      const q = question as MatchingQuestion;
      return q.pairs.map((p) => `${p.left} → ${p.right}`).join('; ');
    }
    case 'ordering': {
      const q = question as OrderingQuestion;
      return q.correctOrder.map((id, i) => `${i + 1}. ${q.items.find((item) => item.id === id)?.text}`).join('; ');
    }
  }
}

function getUserAnswerText(question: Question, answer: UserAnswer): string {
  const ua = answer.userAnswer;
  switch (question.type) {
    case 'single_choice': {
      const q = question as SingleChoiceQuestion;
      return q.options.find((o) => o.id === ua)?.text || 'Нет ответа';
    }
    case 'multiple_choice': {
      const q = question as MultipleChoiceQuestion;
      const selected = ua as string[];
      return selected.map((id) => q.options.find((o) => o.id === id)?.text).filter(Boolean).join(', ') || 'Нет ответа';
    }
    case 'true_false':
      return ua === true ? 'Верно' : ua === false ? 'Неверно' : 'Нет ответа';
    case 'matching': {
      const pairs = ua as Record<string, string>;
      const q = question as MatchingQuestion;
      return q.pairs.map((p) => `${p.left} → ${pairs[p.id] || '?'}`).join('; ');
    }
    case 'ordering': {
      const order = ua as string[];
      const q = question as OrderingQuestion;
      return order.map((id, i) => `${i + 1}. ${q.items.find((item) => item.id === id)?.text}`).join('; ');
    }
  }
}

export default function AnswerReview({ questions, answers, book }: Props) {
  return (
    <div className="text-left mt-8">
      <h3 className="text-lg font-bold text-text mb-4">Разбор ответов</h3>
      <div className="space-y-3">
        {questions.map((question, index) => {
          const answer = answers.find((a) => a.questionId === question.id);
          const isCorrect = answer?.isCorrect ?? false;

          return (
            <details
              key={question.id}
              className={`rounded-xl border-2 overflow-hidden ${
                isCorrect
                  ? 'border-green-200 dark:border-green-800'
                  : 'border-red-200 dark:border-red-800'
              }`}
            >
              <summary
                className={`p-4 cursor-pointer select-none flex items-center gap-3 ${
                  isCorrect
                    ? 'bg-green-50 dark:bg-green-900/20'
                    : 'bg-red-50 dark:bg-red-900/20'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0 ${
                    isCorrect ? 'bg-green-500' : 'bg-red-500'
                  }`}
                >
                  {isCorrect ? '✓' : '✗'}
                </span>
                <span className="text-sm text-text flex-1">
                  {index + 1}. {question.text}
                </span>
                {answer && (
                  <span className="text-xs text-text-muted shrink-0">
                    {answer.pointsEarned}/{question.points}
                  </span>
                )}
              </summary>

              <div className="p-4 bg-surface text-sm space-y-3 border-t border-border">
                {question.arabicQuote && (
                  <ArabicText block>{question.arabicQuote}</ArabicText>
                )}

                {/* User's answer */}
                {answer && (
                  <div className={`rounded-lg p-3 ${
                    isCorrect
                      ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800'
                      : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'
                  }`}>
                    <p className="text-xs font-medium text-text-muted mb-1">Ваш ответ:</p>
                    <p className={`m-0 ${isCorrect ? 'text-green-700 dark:text-green-300' : 'text-red-700 dark:text-red-300'}`}>
                      {getUserAnswerText(question, answer)}
                    </p>
                  </div>
                )}

                {/* Correct answer (only shown if wrong) */}
                {!isCorrect && (
                  <div className="rounded-lg p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
                    <p className="text-xs font-medium text-text-muted mb-1">Правильный ответ:</p>
                    <p className="m-0 text-green-700 dark:text-green-300 font-medium">
                      {getCorrectAnswerText(question)}
                    </p>
                  </div>
                )}

                {/* Explanation */}
                {question.explanation && (
                  <div className="rounded-lg p-3 bg-surface-secondary border border-border">
                    <p className="text-xs font-medium text-text-muted mb-1">Пояснение:</p>
                    <p className="m-0 text-text-secondary">{question.explanation}</p>
                  </div>
                )}

                {/* Link to book */}
                {book.pdfFile && !isCorrect && (
                  <a
                    href={`#/read/${book.id}`}
                    className="inline-flex items-center gap-1.5 text-sm text-primary-600 dark:text-primary-400 no-underline hover:underline"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                    Перечитать в книге
                  </a>
                )}
              </div>
            </details>
          );
        })}
      </div>
    </div>
  );
}

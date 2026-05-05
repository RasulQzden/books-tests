import type { Question } from '../../types/question';
import type { UserAnswer } from '../../types/results';
import SingleChoice from './SingleChoice';
import MultipleChoice from './MultipleChoice';
import TrueFalse from './TrueFalse';
import Matching from './Matching';
import Ordering from './Ordering';
import ArabicText from '../ui/ArabicText';

interface Props {
  question: Question;
  currentAnswer: UserAnswer | undefined;
  onAnswer: (answer: UserAnswer['userAnswer']) => void;
}

export default function QuestionCard({ question, currentAnswer, onAnswer }: Props) {
  const renderQuestion = () => {
    switch (question.type) {
      case 'single_choice':
        return (
          <SingleChoice
            question={question}
            value={currentAnswer?.userAnswer as string | undefined}
            onChange={onAnswer}
          />
        );
      case 'multiple_choice':
        return (
          <MultipleChoice
            question={question}
            value={(currentAnswer?.userAnswer as string[]) || []}
            onChange={onAnswer}
          />
        );
      case 'true_false':
        return (
          <TrueFalse
            value={currentAnswer?.userAnswer as boolean | undefined}
            onChange={onAnswer}
          />
        );
      case 'matching':
        return (
          <Matching
            question={question}
            value={(currentAnswer?.userAnswer as Record<string, string>) || {}}
            onChange={onAnswer}
          />
        );
      case 'ordering':
        return (
          <Ordering
            question={question}
            value={(currentAnswer?.userAnswer as string[]) || []}
            onChange={onAnswer}
          />
        );
    }
  };

  const pointsLabel = question.points === 1 ? 'балл' : question.points < 5 ? 'балла' : 'баллов';

  return (
    <div className="bg-surface rounded-2xl shadow-lg p-6 sm:p-8 border border-border">
      <div className="mb-6">
        <span className="inline-block text-xs text-text-muted uppercase tracking-wider bg-surface-secondary px-2 py-0.5 rounded-md">
          {question.points} {pointsLabel}
        </span>
        <h3 className="text-lg font-semibold text-text mt-2 mb-0">{question.text}</h3>
        {question.arabicQuote && (
          <ArabicText block>{question.arabicQuote}</ArabicText>
        )}
      </div>
      {renderQuestion()}
    </div>
  );
}

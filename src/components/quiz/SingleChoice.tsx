import type { SingleChoiceQuestion } from '../../types/question';

interface Props {
  question: SingleChoiceQuestion;
  value: string | undefined;
  onChange: (value: string) => void;
}

export default function SingleChoice({ question, value, onChange }: Props) {
  return (
    <div className="space-y-3">
      {question.options.map((option) => (
        <div
          key={option.id}
          onClick={() => onChange(option.id)}
          className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
            value === option.id
              ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/30 shadow-sm'
              : 'border-border bg-surface hover:border-primary-300 hover:shadow-sm'
          }`}
        >
          <div
            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${
              value === option.id ? 'border-primary-500 bg-primary-500' : 'border-text-muted'
            }`}
          >
            {value === option.id && <div className="w-2 h-2 rounded-full bg-white" />}
          </div>
          <span className="text-text">{option.text}</span>
        </div>
      ))}
    </div>
  );
}

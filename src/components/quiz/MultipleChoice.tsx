import type { MultipleChoiceQuestion } from '../../types/question';

interface Props {
  question: MultipleChoiceQuestion;
  value: string[];
  onChange: (value: string[]) => void;
}

export default function MultipleChoice({ question, value, onChange }: Props) {
  const toggleOption = (optionId: string) => {
    if (value.includes(optionId)) {
      onChange(value.filter((id) => id !== optionId));
    } else {
      onChange([...value, optionId]);
    }
  };

  return (
    <div className="space-y-3">
      <p className="text-sm text-text-muted mb-1">Выберите несколько вариантов</p>
      {question.options.map((option) => {
        const selected = value.includes(option.id);
        return (
          <div
            key={option.id}
            onClick={() => toggleOption(option.id)}
            className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
              selected
                ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/30 shadow-sm'
                : 'border-border bg-surface hover:border-primary-300 hover:shadow-sm'
            }`}
          >
            <div
              className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 transition-all ${
                selected ? 'border-primary-500 bg-primary-500' : 'border-text-muted'
              }`}
            >
              {selected && (
                <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              )}
            </div>
            <span className="text-text">{option.text}</span>
          </div>
        );
      })}
    </div>
  );
}

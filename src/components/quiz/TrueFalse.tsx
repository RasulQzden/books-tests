interface Props {
  value: boolean | undefined;
  onChange: (value: boolean) => void;
}

export default function TrueFalse({ value, onChange }: Props) {
  return (
    <div className="flex gap-4">
      <button
        type="button"
        onClick={() => onChange(true)}
        className={`flex-1 py-4 px-6 rounded-xl border-2 font-semibold text-lg transition-all cursor-pointer ${
          value === true
            ? 'border-green-500 bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300 shadow-sm'
            : 'border-border bg-surface text-text-secondary hover:border-green-300 hover:shadow-sm'
        }`}
      >
        Верно
      </button>
      <button
        type="button"
        onClick={() => onChange(false)}
        className={`flex-1 py-4 px-6 rounded-xl border-2 font-semibold text-lg transition-all cursor-pointer ${
          value === false
            ? 'border-red-500 bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300 shadow-sm'
            : 'border-border bg-surface text-text-secondary hover:border-red-300 hover:shadow-sm'
        }`}
      >
        Неверно
      </button>
    </div>
  );
}

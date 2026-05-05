interface ProgressBarProps {
  current: number;
  total: number;
}

export default function ProgressBar({ current, total }: ProgressBarProps) {
  const percentage = total > 0 ? (current / total) * 100 : 0;

  return (
    <div className="w-full">
      <div className="flex justify-between text-sm text-text-secondary mb-1">
        <span>Вопрос {current} из {total}</span>
        <span>{Math.round(percentage)}%</span>
      </div>
      <div className="w-full bg-surface-secondary rounded-full h-2.5 border border-border">
        <div
          className="bg-gradient-to-r from-primary-500 to-primary-600 h-full rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

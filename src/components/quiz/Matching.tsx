import { useState, useEffect } from 'react';
import type { MatchingQuestion } from '../../types/question';
import { shuffleArray } from '../../utils/shuffleArray';

interface Props {
  question: MatchingQuestion;
  value: Record<string, string>;
  onChange: (value: Record<string, string>) => void;
}

export default function Matching({ question, value, onChange }: Props) {
  const [shuffledRights, setShuffledRights] = useState<string[]>([]);
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);

  useEffect(() => {
    setShuffledRights(shuffleArray(question.pairs.map((p) => p.right)));
    setSelectedLeft(null);
  }, [question.id]);

  const handleLeftClick = (pairId: string) => {
    setSelectedLeft(selectedLeft === pairId ? null : pairId);
  };

  const handleRightClick = (rightText: string) => {
    if (!selectedLeft) return;
    // Если этот правый уже привязан к другому левому — убираем старую связь
    const newValue = { ...value };
    for (const key of Object.keys(newValue)) {
      if (newValue[key] === rightText) {
        delete newValue[key];
      }
    }
    newValue[selectedLeft] = rightText;
    onChange(newValue);
    setSelectedLeft(null);
  };

  const removePair = (pairId: string) => {
    const newValue = { ...value };
    delete newValue[pairId];
    onChange(newValue);
  };

  const usedRights = new Set(Object.values(value));

  return (
    <div className="space-y-4">
      <p className="text-sm text-text-muted mb-1">Нажмите на элемент слева, затем на соответствующий справа</p>

      <div className="grid grid-cols-2 gap-3">
        {/* Left column */}
        <div className="space-y-2">
          <p className="text-xs font-medium text-text-muted uppercase tracking-wider mb-2">Термин</p>
          {question.pairs.map((pair) => {
            const isSelected = selectedLeft === pair.id;
            const isMatched = pair.id in value;
            return (
              <div
                key={pair.id}
                onClick={() => isMatched ? removePair(pair.id) : handleLeftClick(pair.id)}
                className={`p-3 rounded-xl border-2 cursor-pointer transition-all text-sm font-medium ${
                  isMatched
                    ? 'border-primary-400 bg-primary-50 dark:bg-primary-900/30 text-primary-800 dark:text-primary-200'
                    : isSelected
                    ? 'border-gold-400 bg-gold-400/10 text-text shadow-md ring-2 ring-gold-400/30'
                    : 'border-border bg-surface text-text hover:border-primary-300 hover:shadow-sm'
                }`}
              >
                {pair.left}
                {isMatched && (
                  <span className="block text-xs text-primary-500 dark:text-primary-400 mt-1 font-normal">
                    &rarr; {value[pair.id]}
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Right column */}
        <div className="space-y-2">
          <p className="text-xs font-medium text-text-muted uppercase tracking-wider mb-2">Значение</p>
          {shuffledRights.map((right) => {
            const isUsed = usedRights.has(right);
            return (
              <div
                key={right}
                onClick={() => !isUsed && handleRightClick(right)}
                className={`p-3 rounded-xl border-2 transition-all text-sm ${
                  isUsed
                    ? 'border-primary-300 bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 opacity-60'
                    : selectedLeft
                    ? 'border-gold-300 bg-surface text-text cursor-pointer hover:border-gold-400 hover:shadow-md'
                    : 'border-border bg-surface text-text-secondary'
                }`}
              >
                {right}
              </div>
            );
          })}
        </div>
      </div>

      {Object.keys(value).length > 0 && (
        <p className="text-xs text-text-muted">Нажмите на связанный термин, чтобы отменить связь</p>
      )}
    </div>
  );
}

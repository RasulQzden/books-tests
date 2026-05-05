import { useEffect, useState } from 'react';

interface Props {
  percentage: number;
  passed: boolean;
}

export default function ScoreCircle({ percentage, passed }: Props) {
  const [animatedPercent, setAnimatedPercent] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedPercent(percentage), 100);
    return () => clearTimeout(timer);
  }, [percentage]);

  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animatedPercent / 100) * circumference;
  const color = passed ? '#166534' : '#dc2626';
  const darkColor = passed ? '#4ade80' : '#f87171';

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-44 h-44">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 160 160">
          <circle cx="80" cy="80" r={radius} fill="none" className="stroke-border" strokeWidth="10" />
          <circle
            cx="80" cy="80" r={radius}
            fill="none"
            stroke={color}
            className="dark:hidden"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{ transition: 'stroke-dashoffset 1s ease-out' }}
          />
          <circle
            cx="80" cy="80" r={radius}
            fill="none"
            stroke={darkColor}
            className="hidden dark:block"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{ transition: 'stroke-dashoffset 1s ease-out' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-4xl font-bold ${passed ? 'text-primary-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
            {percentage}%
          </span>
        </div>
      </div>
      <p className={`mt-3 font-bold text-lg ${passed ? 'text-primary-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
        {passed ? 'Тест пройден!' : 'Тест не пройден'}
      </p>
    </div>
  );
}

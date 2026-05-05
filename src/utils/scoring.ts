import type { Question } from '../types/question';
import type { UserAnswer } from '../types/results';

export function checkAnswer(question: Question, userAnswer: UserAnswer['userAnswer']): { isCorrect: boolean; pointsEarned: number } {
  switch (question.type) {
    case 'single_choice': {
      const correct = userAnswer === question.correctAnswer;
      return { isCorrect: correct, pointsEarned: correct ? question.points : 0 };
    }

    case 'true_false': {
      const correct = userAnswer === question.correctAnswer;
      return { isCorrect: correct, pointsEarned: correct ? question.points : 0 };
    }

    case 'multiple_choice': {
      const selected = userAnswer as string[];
      const correctSet = new Set(question.correctAnswers);
      const selectedSet = new Set(selected);

      let correctCount = 0;
      for (const s of selected) {
        if (correctSet.has(s)) correctCount++;
      }

      const wrongCount = selected.length - correctCount;
      const earned = Math.max(0, correctCount - wrongCount);
      const ratio = earned / question.correctAnswers.length;
      const pointsEarned = Math.round(ratio * question.points * 100) / 100;
      const isCorrect = correctSet.size === selectedSet.size && [...correctSet].every((c) => selectedSet.has(c));
      return { isCorrect, pointsEarned };
    }

    case 'matching': {
      const userPairs = userAnswer as Record<string, string>;
      let correct = 0;
      for (const pair of question.pairs) {
        if (userPairs[pair.id] === pair.right) correct++;
      }
      const ratio = correct / question.pairs.length;
      return {
        isCorrect: correct === question.pairs.length,
        pointsEarned: Math.round(ratio * question.points * 100) / 100,
      };
    }

    case 'ordering': {
      const userOrder = userAnswer as string[];
      const isCorrect = question.correctOrder.every((id, i) => id === userOrder[i]);
      return { isCorrect, pointsEarned: isCorrect ? question.points : 0 };
    }

    default:
      return { isCorrect: false, pointsEarned: 0 };
  }
}

export function calculateResults(questions: Question[], answers: Map<string, UserAnswer>): {
  correctAnswers: number;
  totalPoints: number;
  earnedPoints: number;
  percentage: number;
} {
  let correctAnswers = 0;
  let totalPoints = 0;
  let earnedPoints = 0;

  for (const q of questions) {
    totalPoints += q.points;
    const answer = answers.get(q.id);
    if (answer) {
      if (answer.isCorrect) correctAnswers++;
      earnedPoints += answer.pointsEarned;
    }
  }

  const percentage = totalPoints > 0 ? Math.round((earnedPoints / totalPoints) * 100) : 0;

  return { correctAnswers, totalPoints, earnedPoints, percentage };
}

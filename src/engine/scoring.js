import { SCORING } from '../constants/game';

export const calculatePoints = (isCorrect, isTimeout, elapsedMs, maxTimeSeconds) => {
  if (isTimeout)  return SCORING.TIMEOUT;
  if (!isCorrect) return SCORING.INCORRECT;

  const elapsedSeconds = elapsedMs / 1000;
  const threshold = maxTimeSeconds * 0.75;

  return elapsedSeconds < threshold
    ? SCORING.CORRECT_FAST
    : SCORING.CORRECT_IN_TIME;
};
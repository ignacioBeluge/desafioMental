import { DIFFICULTY } from '../constants/game';

const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const generateOptions = (correct) => {
  const offsets = [-3, -2, -1, 1, 2, 3];
  const wrong = new Set();
  while (wrong.size < 3) {
    const offset = offsets[rand(0, offsets.length - 1)];
    const val = correct + offset;
    if (val !== correct) wrong.add(val);
  }
  const options = [correct, ...wrong];
  return options.sort(() => Math.random() - 0.5);
};

export const generateOperation = (difficulty) => {
  let a, b, operator, correctAnswer;

  if (difficulty === DIFFICULTY.easy) {
    a = rand(1, 20);
    b = rand(1, 20);
    operator = ['+', '-'][rand(0, 1)];
  } else if (difficulty === DIFFICULTY.medium) {
    a = rand(2, 12);
    b = rand(2, 12);
    operator = ['*', '+', '-'][rand(0, 2)];
  } else {
    a = rand(10, 99);
    b = rand(2, 20);
    operator = ['+', '-', '*'][rand(0, 2)];
  }

  switch (operator) {
    case '+': correctAnswer = a + b; break;
    case '-': correctAnswer = a - b; break;
    case '*': correctAnswer = a * b; break;
  }

  const symbol = operator === '*' ? '×' : operator;

  return {
    question: `${a} ${symbol} ${b}`,
    correctAnswer,
    displayAnswer: Math.random() > 0.5
      ? correctAnswer
      : correctAnswer + rand(1, 5) * (Math.random() > 0.5 ? 1 : -1),
    options: generateOptions(correctAnswer),
  };
};
export const DIFFICULTY = {
  easy:   'easy',
  medium: 'medium',
  hard:   'hard',
};

export const GAME_MODE = {
  classic:     'classic',
  truefalse:   'truefalse',
  multichoice: 'multichoice',
  endless:     'endless',
};

// Tiempo máximo por operación en segundos según dificultad
export const TIME_PER_OPERATION = {
  easy:   10,
  medium: 7,
  hard:   4,
};

// Cantidad de rondas por defecto
export const DEFAULT_ROUNDS = 10;

// Puntos
export const SCORING = {
  CORRECT_FAST:    100,
  CORRECT_IN_TIME: 70,
  INCORRECT:       -30,
  TIMEOUT:         -50,
};
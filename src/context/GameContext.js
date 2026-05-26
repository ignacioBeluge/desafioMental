import React, { createContext, useContext, useState } from "react";
import { DIFFICULTY, GAME_MODE, DEFAULT_ROUNDS } from "../constants/game";

const GameContext = createContext();

export function GameProvider({ children }) {
  const [config, setConfig] = useState({
    difficulty: DIFFICULTY.easy,
    mode: GAME_MODE.classic,
    totalRounds: DEFAULT_ROUNDS,
  });

  const [session, setSession] = useState(null);

  const startSession = () => {
    setSession({
      mode: config.mode,
      difficulty: config.difficulty,
      totalRounds: config.totalRounds,
      results: [],
      totalScore: 0,
      date: new Date().toISOString(),
    });
  };

  const addResult = (result) => {
    setSession((prev) => ({
      ...prev,
      results: [...prev.results, result],
      totalScore: prev.totalScore + result.pointsEarned,
    }));
  };

  const resetSession = () => setSession(null);

  return (
    <GameContext.Provider value={{ config, setConfig, session, startSession, addResult, resetSession }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  return useContext(GameContext);
}
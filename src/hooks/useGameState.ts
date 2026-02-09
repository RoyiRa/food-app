import { useCallback, useRef, useState } from "react";
import type { FoodItem, GameMode, GameSettings, GameState } from "../types";
import { GAME, TIMING } from "../config/constants";
import { selectPair } from "../lib/pair-selection";
import { getBestStreak, setBestStreak } from "../lib/storage";

const initialState = (mode: GameMode): GameState => ({
  phase: "choosing",
  currentPair: null,
  nextPair: null,
  currentStreak: 0,
  bestStreak: getBestStreak(mode),
  chosenIndex: null,
  isCorrect: null,
  roundCount: 0,
});

export function useGameState(settings: GameSettings) {
  const [state, setState] = useState<GameState>(() =>
    initialState(settings.mode),
  );
  const recentIdsRef = useRef<string[]>([]);

  const generatePair = useCallback((): [FoodItem, FoodItem] => {
    return selectPair(settings, recentIdsRef.current);
  }, [settings]);

  const addToRecent = useCallback((pair: [FoodItem, FoodItem]) => {
    recentIdsRef.current = [
      ...recentIdsRef.current,
      pair[0].id,
      pair[1].id,
    ].slice(-GAME.RECENT_ITEMS_MEMORY);
  }, []);

  const startGame = useCallback(() => {
    recentIdsRef.current = [];
    const pair = generatePair();
    addToRecent(pair);
    setState({
      ...initialState(settings.mode),
      currentPair: pair,
      nextPair: generatePair(),
    });
  }, [settings.mode, generatePair, addToRecent]);

  const makeChoice = useCallback(
    (chosenIndex: 0 | 1) => {
      if (state.phase !== "choosing" || !state.currentPair) return;

      const pair = state.currentPair;
      const chosenFood = pair[chosenIndex];
      const otherFood = pair[1 - chosenIndex];

      const getValue = (f: FoodItem) =>
        settings.mode === "calories" ? f.calories : f.protein;

      const chosenVal = getValue(chosenFood);
      const otherVal = getValue(otherFood);
      const isCorrect = chosenVal >= otherVal; // tie = correct

      const newStreak = isCorrect ? state.currentStreak + 1 : 0;
      const newBest = Math.max(state.bestStreak, newStreak);

      if (newBest > state.bestStreak) {
        setBestStreak(settings.mode, newBest);
      }

      setState((prev) => ({
        ...prev,
        phase: "revealing",
        chosenIndex,
        isCorrect,
        currentStreak: newStreak,
        bestStreak: newBest,
        roundCount: prev.roundCount + 1,
      }));
    },
    [state.phase, state.currentPair, state.currentStreak, state.bestStreak, settings.mode],
  );

  const advanceRound = useCallback(() => {
    if (state.phase !== "revealing") return;

    setState((prev) => ({
      ...prev,
      phase: "transitioning",
    }));

    setTimeout(() => {
      const nextPair = state.nextPair || generatePair();
      addToRecent(nextPair);

      setState((prev) => ({
        ...prev,
        phase: "choosing",
        currentPair: nextPair,
        nextPair: generatePair(),
        chosenIndex: null,
        isCorrect: null,
      }));
    }, TIMING.TRANSITION_DURATION);
  }, [state.phase, state.nextPair, generatePair, addToRecent]);

  return {
    state,
    startGame,
    makeChoice,
    advanceRound,
  };
}

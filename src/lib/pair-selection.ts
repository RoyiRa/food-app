import type { FoodItem, GameSettings } from "../types";
import { foods } from "../data/foods";
import {
  DIFFICULTY,
  NORMAL_WEIGHTS,
  HARD_WEIGHTS,
  GAME,
} from "../config/constants";

type DifficultyLevel = "easy" | "medium" | "hard";

function getPercentDifference(a: number, b: number): number {
  const max = Math.max(a, b);
  if (max === 0) return 0;
  return (Math.abs(a - b) / max) * 100;
}

function getDifficultyLevel(pctDiff: number): DifficultyLevel {
  if (pctDiff >= DIFFICULTY.EASY_THRESHOLD) return "easy";
  if (pctDiff >= DIFFICULTY.MEDIUM_THRESHOLD) return "medium";
  return "hard";
}

function rollDifficulty(hardMode: boolean): DifficultyLevel {
  const weights = hardMode ? HARD_WEIGHTS : NORMAL_WEIGHTS;
  const roll = Math.random();
  if (roll < weights.easy) return "easy";
  if (roll < weights.easy + weights.medium) return "medium";
  return "hard";
}

function sharesTags(a: FoodItem, b: FoodItem): boolean {
  return a.tags.some((tag) => b.tags.includes(tag));
}

export function selectPair(
  settings: GameSettings,
  recentIds: string[],
): [FoodItem, FoodItem] {
  const targetDifficulty = rollDifficulty(settings.hardMode);
  const mode = settings.mode;

  const available = foods.filter((f) => !recentIds.includes(f.id));
  const pool = available.length >= 20 ? available : foods;

  const wantCrossCategory = Math.random() < GAME.CROSS_CATEGORY_CHANCE;

  let bestPair: [FoodItem, FoodItem] | null = null;
  let bestScore = Infinity;

  for (let attempt = 0; attempt < GAME.MAX_PAIR_ATTEMPTS; attempt++) {
    const i = Math.floor(Math.random() * pool.length);
    let j = Math.floor(Math.random() * pool.length);
    if (i === j) j = (j + 1) % pool.length;

    const a = pool[i];
    const b = pool[j];

    const valueA = mode === "calories" ? a.calories : a.protein;
    const valueB = mode === "calories" ? b.calories : b.protein;
    const pctDiff = getPercentDifference(valueA, valueB);
    const level = getDifficultyLevel(pctDiff);

    // Prefer cross-category pairs
    const isCross = !sharesTags(a, b);
    if (wantCrossCategory && !isCross && attempt < GAME.MAX_PAIR_ATTEMPTS / 2) {
      continue;
    }

    // Score: 0 is perfect match to target difficulty
    const targetMap: Record<DifficultyLevel, number> = {
      easy: 80,
      medium: 40,
      hard: 12,
    };
    const score = Math.abs(pctDiff - targetMap[targetDifficulty]);

    if (level === targetDifficulty && score < bestScore) {
      bestScore = score;
      bestPair = [a, b];
    }

    // Also accept if close enough
    if (!bestPair && score < bestScore) {
      bestScore = score;
      bestPair = [a, b];
    }
  }

  if (!bestPair) {
    // Absolute fallback: pick any two different items
    const a = pool[0];
    const b = pool[1];
    bestPair = [a, b];
  }

  return bestPair;
}

export const DIFFICULTY = {
  EASY_THRESHOLD: 60,
  MEDIUM_THRESHOLD: 25,
} as const;

export const NORMAL_WEIGHTS = {
  easy: 0.3,
  medium: 0.5,
  hard: 0.2,
} as const;

export const HARD_WEIGHTS = {
  easy: 0.05,
  medium: 0.35,
  hard: 0.6,
} as const;

export const TIMING = {
  REVEAL_DURATION: 2000,
  TRANSITION_DURATION: 300,
} as const;

export const GAME = {
  RECENT_ITEMS_MEMORY: 10,
  CROSS_CATEGORY_CHANCE: 0.7,
  MAX_PAIR_ATTEMPTS: 50,
} as const;

export const LEADERBOARD = {
  PAGE_SIZE: 50,
  MIN_NICKNAME_LENGTH: 2,
  MAX_NICKNAME_LENGTH: 20,
} as const;

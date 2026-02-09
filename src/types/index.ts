export type FoodTag =
  | "fast-food"
  | "meal"
  | "snack"
  | "drink"
  | "dessert"
  | "fruit"
  | "vegetable"
  | "breakfast"
  | "seafood"
  | "asian"
  | "mexican"
  | "italian"
  | "israeli"
  | "healthy"
  | "indulgent"
  | "bread"
  | "dairy"
  | "meat"
  | "salad"
  | "soup"
  | "pizza";

export interface FoodItem {
  id: string;
  name: string;
  portion: string;
  imageUrl: string;
  calories: number;
  protein: number;
  tags: FoodTag[];
}

export type GameMode = "calories" | "protein";

export type TimeWindow = "daily" | "weekly" | "all-time";

export type Screen = "home" | "game" | "leaderboard";

export type RoundPhase = "choosing" | "revealing" | "transitioning";

export interface GameSettings {
  mode: GameMode;
  hardMode: boolean;
}

export interface GameState {
  phase: RoundPhase;
  currentPair: [FoodItem, FoodItem] | null;
  nextPair: [FoodItem, FoodItem] | null;
  currentStreak: number;
  bestStreak: number;
  chosenIndex: number | null;
  isCorrect: boolean | null;
  roundCount: number;
}

export interface LeaderboardEntry {
  id: string;
  nickname: string;
  mode: GameMode;
  best_streak: number;
  created_at: string;
}

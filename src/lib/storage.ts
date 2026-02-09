import type { GameMode } from "../types";

const KEYS = {
  bestStreak: (mode: GameMode) => `food-hl-best-${mode}`,
  hardMode: "food-hl-hard-mode",
  lastMode: "food-hl-last-mode",
  nickname: "food-hl-nickname",
} as const;

export function getBestStreak(mode: GameMode): number {
  const val = localStorage.getItem(KEYS.bestStreak(mode));
  return val ? parseInt(val, 10) : 0;
}

export function setBestStreak(mode: GameMode, streak: number): void {
  localStorage.setItem(KEYS.bestStreak(mode), String(streak));
}

export function getHardMode(): boolean {
  return localStorage.getItem(KEYS.hardMode) === "true";
}

export function setHardMode(on: boolean): void {
  localStorage.setItem(KEYS.hardMode, String(on));
}

export function getLastMode(): GameMode {
  return (localStorage.getItem(KEYS.lastMode) as GameMode) || "calories";
}

export function setLastMode(mode: GameMode): void {
  localStorage.setItem(KEYS.lastMode, mode);
}

export function getNickname(): string {
  return localStorage.getItem(KEYS.nickname) || "";
}

export function setNickname(name: string): void {
  localStorage.setItem(KEYS.nickname, name);
}

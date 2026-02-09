import { useState } from "react";
import { motion } from "motion/react";
import type { GameMode, GameSettings } from "../../types";
import { ModeSelector } from "../shared/ModeSelector";
import { getHardMode, setHardMode, getLastMode, setLastMode, getBestStreak } from "../../lib/storage";
import { foods } from "../../data/foods";

interface HomeScreenProps {
  onStartGame: (settings: GameSettings) => void;
  onViewLeaderboard: () => void;
}

// Pick a stable background image from the food data
const bgImageUrl = foods[0].imageUrl;

const stagger = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export function HomeScreen({ onStartGame, onViewLeaderboard }: HomeScreenProps) {
  const [mode, setMode] = useState<GameMode>(getLastMode);
  const [hardMode, setHardModeState] = useState(getHardMode);

  const handleModeChange = (m: GameMode) => {
    setMode(m);
    setLastMode(m);
  };

  const handleHardModeToggle = () => {
    const next = !hardMode;
    setHardModeState(next);
    setHardMode(next);
  };

  const handleStart = () => {
    onStartGame({ mode, hardMode });
  };

  const best = getBestStreak(mode);

  return (
    <div className="h-full flex flex-col items-center justify-center bg-bg px-6 relative overflow-hidden">
      {/* Atmospheric blurred food background */}
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage: `url(${bgImageUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "blur(60px) saturate(0.5)",
        }}
      />

      <motion.div
        className="relative z-10 flex flex-col items-center w-full"
        variants={stagger}
        initial="hidden"
        animate="show"
      >
        {/* Title lockup */}
        <motion.div className="text-center mb-10" variants={fadeUp}>
          <h1 className="font-display font-extrabold text-text leading-none">
            <span className="block text-4xl tracking-tight">HIGHER</span>
            <span className="block text-4xl tracking-tight">OR LOWER</span>
          </h1>
          <p className="font-semibold text-xs tracking-[0.25em] uppercase text-amber mt-2">
            Food Edition
          </p>
          <p className="text-text-muted text-sm mt-4 max-w-[260px] mx-auto">
            Which food has more {mode === "calories" ? "calories" : "protein"}?
            Tap to guess.
          </p>
        </motion.div>

        {/* Mode selector */}
        <motion.div variants={fadeUp}>
          <ModeSelector mode={mode} onChange={handleModeChange} />
        </motion.div>

        {/* Hard mode toggle */}
        <motion.button
          variants={fadeUp}
          onClick={handleHardModeToggle}
          className={`mt-4 flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold tracking-wider uppercase transition-all ${
            hardMode
              ? "bg-wrong/15 text-wrong border border-wrong/25"
              : "bg-surface-light/60 text-text-muted border border-glass hover:text-text"
          }`}
        >
          {hardMode ? "Hard Mode ON" : "Hard Mode"}
        </motion.button>

        {/* Best streak */}
        {best > 0 && (
          <motion.div variants={fadeUp} className="mt-6 flex flex-col items-center">
            <span className="text-text-muted text-[10px] font-semibold tracking-widest uppercase">
              Personal Best
            </span>
            <span className="font-mono text-2xl font-bold text-amber mt-0.5">
              {best}
            </span>
          </motion.div>
        )}

        {/* Play button */}
        <motion.button
          variants={fadeUp}
          onClick={handleStart}
          className="relative mt-8 w-full max-w-xs bg-amber hover:bg-amber-dark text-bg font-display font-bold text-lg tracking-wider uppercase py-4 rounded-2xl shadow-lg transition-colors overflow-hidden animate-glow-pulse"
        >
          <span className="relative z-10">PLAY</span>
          {/* Shimmer effect */}
          <div className="absolute inset-0 overflow-hidden rounded-2xl">
            <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          </div>
        </motion.button>

        {/* Leaderboard link */}
        <motion.button
          variants={fadeUp}
          onClick={onViewLeaderboard}
          className="mt-5 flex items-center gap-1.5 text-text-muted hover:text-text text-xs font-semibold tracking-wider uppercase transition-colors"
        >
          Leaderboard
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M5 3L9 7L5 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </motion.button>
      </motion.div>
    </div>
  );
}

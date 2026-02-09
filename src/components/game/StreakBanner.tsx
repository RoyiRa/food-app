import { motion, AnimatePresence } from "motion/react";

interface StreakBannerProps {
  current: number;
  best: number;
  isCorrect: boolean | null;
}

export function StreakBanner({ current, best, isCorrect }: StreakBannerProps) {
  return (
    <div
      className={`relative ${
        isCorrect === true
          ? "animate-pulse-correct"
          : isCorrect === false
            ? "animate-shake-wrong"
            : ""
      }`}
    >
      <div className="flex items-center justify-center gap-6 py-2.5 px-4">
        <div className="flex items-center gap-2">
          <span className="text-text-muted text-[10px] font-semibold tracking-widest uppercase">
            Streak
          </span>
          <AnimatePresence mode="popLayout">
            <motion.span
              key={current}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
              className="font-mono text-lg font-bold text-amber"
            >
              {current}
            </motion.span>
          </AnimatePresence>
        </div>

        <div className="w-px h-4 bg-text-dim" />

        <div className="flex items-center gap-2">
          <span className="text-text-muted text-[10px] font-semibold tracking-widest uppercase">
            Best
          </span>
          <span className="font-mono text-lg font-bold text-text-muted">
            {best}
          </span>
        </div>
      </div>

      {/* Decorative gradient line */}
      <div className="h-px bg-gradient-to-r from-transparent via-text-dim to-transparent" />
    </div>
  );
}

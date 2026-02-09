import { motion } from "motion/react";

interface RevealOverlayProps {
  isCorrect: boolean;
  onContinue: () => void;
}

export function RevealOverlay({ isCorrect, onContinue }: RevealOverlayProps) {
  return (
    <div
      className="absolute inset-x-0 bottom-0 z-20 px-4 pb-4"
      onClick={onContinue}
    >
      {/* Dimming gradient */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-bg/80 to-transparent pointer-events-none" />

      <motion.button
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        onClick={onContinue}
        className={`relative w-full py-3 rounded-2xl font-display font-bold text-sm text-white shadow-lg transition-transform active:scale-95 flex items-center justify-center gap-2 backdrop-blur-sm ${
          isCorrect
            ? "bg-correct/90 shadow-correct/20"
            : "bg-wrong/90 shadow-wrong/20"
        }`}
      >
        {isCorrect ? (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M3 8.5L6.5 12L13 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
        {isCorrect ? "Correct! Tap to continue" : "Wrong! Tap to continue"}
      </motion.button>
    </div>
  );
}

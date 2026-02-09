import { useState } from "react";
import { motion } from "motion/react";
import { getNickname, setNickname as saveNickname } from "../../lib/storage";
import { LEADERBOARD } from "../../config/constants";

interface NicknameModalProps {
  streak: number;
  onSubmit: (nickname: string) => void;
  onCancel: () => void;
}

export function NicknameModal({ streak, onSubmit, onCancel }: NicknameModalProps) {
  const [name, setName] = useState(getNickname);
  const trimmed = name.trim();
  const valid =
    trimmed.length >= LEADERBOARD.MIN_NICKNAME_LENGTH &&
    trimmed.length <= LEADERBOARD.MAX_NICKNAME_LENGTH;

  const handleSubmit = () => {
    if (!valid) return;
    saveNickname(trimmed);
    onSubmit(trimmed);
  };

  return (
    <div className="fixed inset-0 bg-bg/80 backdrop-blur-md flex items-center justify-center z-50 p-6">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        className="bg-surface border border-glass rounded-3xl p-8 w-full max-w-sm"
      >
        <h2 className="font-display text-xl font-bold text-text text-center">
          Nice streak!
        </h2>
        <div className="flex flex-col items-center mt-3">
          <span className="font-mono text-4xl font-bold text-amber">
            {streak}
          </span>
        </div>
        <p className="text-text-muted text-sm text-center mt-2">
          Submit your score to the leaderboard?
        </p>

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your nickname"
          maxLength={LEADERBOARD.MAX_NICKNAME_LENGTH}
          className="mt-5 w-full bg-surface-light border border-glass rounded-xl px-4 py-3 text-text text-center font-medium placeholder:text-text-dim focus:outline-none focus:border-amber/40 transition-colors"
          autoFocus
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
        />

        <div className="flex gap-3 mt-5">
          <button
            onClick={onCancel}
            className="flex-1 py-3 rounded-2xl font-semibold text-sm text-text-muted border border-glass hover:border-glass-hover transition-colors"
          >
            Skip
          </button>
          <button
            onClick={handleSubmit}
            disabled={!valid}
            className="flex-1 py-3 rounded-2xl font-display font-bold text-sm text-bg bg-amber hover:bg-amber-dark disabled:opacity-40 disabled:cursor-not-allowed transition-all"
          >
            Submit
          </button>
        </div>
      </motion.div>
    </div>
  );
}

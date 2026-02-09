import { motion } from "motion/react";
import type { FoodItem, GameMode } from "../../types";
import { FoodCard } from "./FoodCard";

interface CardPairProps {
  pair: [FoodItem, FoodItem];
  mode: GameMode;
  revealed: boolean;
  chosenIndex: number | null;
  isCorrect: boolean | null;
  onChoose: (index: 0 | 1) => void;
}

export function CardPair({
  pair,
  mode,
  revealed,
  chosenIndex,
  isCorrect,
  onChoose,
}: CardPairProps) {
  return (
    <div className="flex flex-col gap-3 flex-1 min-h-0 px-3 h-full">
      <FoodCard
        food={pair[0]}
        mode={mode}
        revealed={revealed}
        isChosen={chosenIndex === 0}
        isCorrect={chosenIndex === 0 ? isCorrect : null}
        onClick={() => onChoose(0)}
        disabled={revealed}
        position="top"
      />

      {/* VS diamond badge */}
      <div className="flex items-center justify-center -my-2 z-10">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 400, damping: 20, delay: 0.15 }}
          className="w-10 h-10 bg-surface border border-copper flex items-center justify-center shadow-lg rotate-45 animate-float"
        >
          <span className="font-display text-xs font-bold text-copper -rotate-45">VS</span>
        </motion.div>
      </div>

      <FoodCard
        food={pair[1]}
        mode={mode}
        revealed={revealed}
        isChosen={chosenIndex === 1}
        isCorrect={chosenIndex === 1 ? isCorrect : null}
        onClick={() => onChoose(1)}
        disabled={revealed}
        position="bottom"
      />
    </div>
  );
}

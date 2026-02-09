import { motion } from "motion/react";
import type { FoodItem, GameMode } from "../../types";

interface FoodCardProps {
  food: FoodItem;
  mode: GameMode;
  revealed: boolean;
  isChosen: boolean;
  isCorrect: boolean | null;
  onClick: () => void;
  disabled: boolean;
  position: "top" | "bottom";
}

export function FoodCard({
  food,
  mode,
  revealed,
  isChosen,
  isCorrect,
  onClick,
  disabled,
  position,
}: FoodCardProps) {
  const value = mode === "calories" ? food.calories : food.protein;
  const unit = mode === "calories" ? "cal" : "g protein";

  const borderStyle = revealed
    ? isChosen
      ? isCorrect
        ? "border-2 border-correct shadow-[0_0_20px_rgba(110,207,142,0.3)]"
        : "border-2 border-wrong shadow-[0_0_20px_rgba(232,108,122,0.3)]"
      : "border border-glass"
    : "border border-glass hover:border-glass-hover";

  const animClass = revealed && isChosen
    ? isCorrect
      ? "animate-pulse-correct"
      : "animate-shake-wrong"
    : "";

  return (
    <motion.button
      initial={{ opacity: 0, y: position === "top" ? -40 : 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      onClick={onClick}
      disabled={disabled}
      className={`relative w-full flex-1 min-h-0 overflow-hidden rounded-3xl ${borderStyle} ${animClass} transition-all duration-200 ${
        !disabled ? "active:scale-[0.98] cursor-pointer" : ""
      } ${position === "top" ? "rounded-b-xl" : "rounded-t-xl"}`}
    >
      {/* Image */}
      <div className="absolute inset-0">
        <img
          src={food.imageUrl}
          alt={food.name}
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 card-vignette" />
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col justify-end p-4">
        <h3 className="font-display text-2xl font-bold text-white drop-shadow-lg" style={{ textShadow: "0 2px 8px rgba(0,0,0,0.5)" }}>
          {food.name}
        </h3>
        <p className="text-white/60 text-xs font-medium mt-0.5">
          {food.portion}
        </p>

        {/* Revealed value */}
        {revealed && (
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
            className="mt-2"
          >
            <span className="font-mono text-4xl font-bold text-white drop-shadow-lg">
              {value.toLocaleString()}
            </span>
            <span className="text-white/70 text-sm font-semibold ml-1.5">
              {unit}
            </span>
          </motion.div>
        )}
      </div>

      {/* Tap hint when not revealed */}
      {!disabled && !revealed && (
        <div className="absolute top-3 right-3 bg-surface/80 backdrop-blur-sm border border-glass-hover text-amber text-xs font-semibold px-2.5 py-1 rounded-full">
          TAP
        </div>
      )}
    </motion.button>
  );
}

import { motion } from "motion/react";
import type { GameMode } from "../../types";

interface ModeSelectorProps {
  mode: GameMode;
  onChange: (mode: GameMode) => void;
}

const modes: { value: GameMode; label: string }[] = [
  { value: "calories", label: "CALORIES" },
  { value: "protein", label: "PROTEIN" },
];

export function ModeSelector({ mode, onChange }: ModeSelectorProps) {
  return (
    <div className="relative flex border border-glass rounded-2xl p-1 w-full max-w-xs">
      {modes.map((m) => (
        <button
          key={m.value}
          onClick={() => onChange(m.value)}
          className={`relative flex-1 py-2.5 rounded-xl text-xs font-semibold tracking-wider transition-colors z-10 ${
            mode === m.value
              ? "text-bg"
              : "text-text-muted hover:text-text"
          }`}
        >
          {mode === m.value && (
            <motion.div
              layoutId="mode-indicator"
              className="absolute inset-0 bg-amber rounded-xl"
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
          )}
          <span className="relative z-10">{m.label}</span>
        </button>
      ))}
    </div>
  );
}

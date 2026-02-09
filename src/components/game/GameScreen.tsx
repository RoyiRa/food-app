import { useEffect, useRef, useState } from "react";
import type { GameSettings } from "../../types";
import { useGameState } from "../../hooks/useGameState";
import { useLeaderboard } from "../../hooks/useLeaderboard";
import { TIMING } from "../../config/constants";
import { supabase } from "../../lib/supabase";
import { Header } from "../shared/Header";
import { StreakBanner } from "./StreakBanner";
import { CardPair } from "./CardPair";
import { RevealOverlay } from "./RevealOverlay";
import { NicknameModal } from "../leaderboard/NicknameModal";

interface GameScreenProps {
  settings: GameSettings;
  onBack: () => void;
  onViewLeaderboard: () => void;
}

export function GameScreen({
  settings,
  onBack,
  onViewLeaderboard,
}: GameScreenProps) {
  const { state, startGame, makeChoice, advanceRound } = useGameState(settings);
  const { submitScore } = useLeaderboard();
  const autoAdvanceRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [showNicknameModal, setShowNicknameModal] = useState(false);
  const lastSubmittedStreak = useRef(0);

  useEffect(() => {
    startGame();
  }, [startGame]);

  // Auto-advance after reveal
  useEffect(() => {
    if (state.phase === "revealing") {
      autoAdvanceRef.current = setTimeout(() => {
        advanceRound();
      }, TIMING.REVEAL_DURATION);
      return () => clearTimeout(autoAdvanceRef.current);
    }
  }, [state.phase, advanceRound]);

  // Show nickname modal when streak breaks and was > 0
  useEffect(() => {
    if (
      state.phase === "revealing" &&
      state.isCorrect === false &&
      state.bestStreak > 0 &&
      state.bestStreak > lastSubmittedStreak.current &&
      supabase
    ) {
      setShowNicknameModal(true);
    }
  }, [state.phase, state.isCorrect, state.bestStreak]);

  const handleAdvance = () => {
    clearTimeout(autoAdvanceRef.current);
    advanceRound();
  };

  const handleSubmitScore = async (nickname: string) => {
    await submitScore(nickname, state.bestStreak, settings.mode);
    lastSubmittedStreak.current = state.bestStreak;
    setShowNicknameModal(false);
  };

  const modeLabel = settings.mode === "calories" ? "Calories" : "Protein";
  const title = `${modeLabel}${settings.hardMode ? " (Hard)" : ""}`;

  return (
    <div className="h-full flex flex-col bg-bg">
      <Header
        title={title}
        onBack={onBack}
        rightAction={
          <button
            onClick={onViewLeaderboard}
            className="text-text-muted hover:text-amber transition-colors"
            title="Leaderboard"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M10 2L12.5 7.5L18 8L14 12L15 18L10 15L5 18L6 12L2 8L7.5 7.5L10 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
            </svg>
          </button>
        }
      />

      <StreakBanner
        current={state.currentStreak}
        best={state.bestStreak}
        isCorrect={state.phase === "revealing" ? state.isCorrect : null}
      />

      <div className="flex-1 min-h-0 relative pb-3 flex flex-col">
        {state.currentPair && (
          <CardPair
            pair={state.currentPair}
            mode={settings.mode}
            revealed={state.phase === "revealing"}
            chosenIndex={state.chosenIndex}
            isCorrect={state.isCorrect}
            onChoose={makeChoice}
          />
        )}

        {state.phase === "revealing" && state.isCorrect !== null && (
          <RevealOverlay
            isCorrect={state.isCorrect}
            onContinue={handleAdvance}
          />
        )}
      </div>

      {/* Preload next pair images */}
      {state.nextPair && (
        <div className="hidden">
          <img src={state.nextPair[0].imageUrl} alt="" />
          <img src={state.nextPair[1].imageUrl} alt="" />
        </div>
      )}

      {/* Nickname modal for leaderboard submission */}
      {showNicknameModal && (
        <NicknameModal
          streak={state.bestStreak}
          onSubmit={handleSubmitScore}
          onCancel={() => setShowNicknameModal(false)}
        />
      )}
    </div>
  );
}

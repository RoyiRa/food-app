import { Header } from "../shared/Header";
import { ModeSelector } from "../shared/ModeSelector";
import { LeaderboardTable } from "./LeaderboardTable";
import { useLeaderboard } from "../../hooks/useLeaderboard";

interface LeaderboardScreenProps {
  onBack: () => void;
}

export function LeaderboardScreen({ onBack }: LeaderboardScreenProps) {
  const { entries, loading, mode, setMode, timeWindow, setTimeWindow } =
    useLeaderboard();

  return (
    <div className="h-full flex flex-col bg-bg">
      <Header title="Leaderboard" onBack={onBack} />

      <div className="flex justify-center py-3 px-4">
        <ModeSelector mode={mode} onChange={setMode} />
      </div>

      <LeaderboardTable
        entries={entries}
        loading={loading}
        timeWindow={timeWindow}
        onTimeWindowChange={setTimeWindow}
      />
    </div>
  );
}

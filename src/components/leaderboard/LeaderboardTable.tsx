import type { LeaderboardEntry, TimeWindow } from "../../types";

interface LeaderboardTableProps {
  entries: LeaderboardEntry[];
  loading: boolean;
  timeWindow: TimeWindow;
  onTimeWindowChange: (tw: TimeWindow) => void;
}

const TIME_WINDOWS: { value: TimeWindow; label: string }[] = [
  { value: "daily", label: "Today" },
  { value: "weekly", label: "This Week" },
  { value: "all-time", label: "All Time" },
];

function getRankStyle(rank: number): string {
  if (rank === 1) return "text-amber";
  if (rank === 2) return "text-copper";
  if (rank === 3) return "text-text-muted";
  return "text-text-dim";
}

export function LeaderboardTable({
  entries,
  loading,
  timeWindow,
  onTimeWindowChange,
}: LeaderboardTableProps) {
  return (
    <div className="flex flex-col flex-1 min-h-0">
      {/* Time window tabs */}
      <div className="flex border border-glass rounded-2xl p-1 mx-4 mb-3">
        {TIME_WINDOWS.map((tw) => (
          <button
            key={tw.value}
            onClick={() => onTimeWindowChange(tw.value)}
            className={`flex-1 py-2 rounded-xl text-xs font-semibold tracking-wider transition-all ${
              timeWindow === tw.value
                ? "bg-surface-lighter text-text"
                : "text-text-muted hover:text-text"
            }`}
          >
            {tw.label}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="flex-1 overflow-y-auto px-4 pb-4">
        {loading ? (
          <div className="flex items-center justify-center py-12 gap-1.5">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-2 h-2 rounded-full bg-text-muted"
                style={{
                  animation: `dot-shimmer 1.2s ease-in-out ${i * 0.2}s infinite`,
                }}
              />
            ))}
          </div>
        ) : entries.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12">
            <p className="font-display text-lg font-bold text-text">No scores yet</p>
            <p className="text-text-muted text-sm mt-1">Be the first to play.</p>
          </div>
        ) : (
          <div className="space-y-1.5">
            {entries.map((entry, i) => (
              <div
                key={entry.id}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl ${
                  i < 3
                    ? "bg-surface-light border border-glass"
                    : "bg-surface-light/50"
                }`}
              >
                <div className={`w-8 text-center font-mono font-bold text-sm ${getRankStyle(i + 1)}`}>
                  {i + 1}
                </div>
                <div className="flex-1 font-medium text-sm text-text truncate">
                  {entry.nickname}
                </div>
                <div className="font-mono font-bold text-sm text-amber">
                  {entry.best_streak}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

import { useCallback, useEffect, useState } from "react";
import type { GameMode, LeaderboardEntry, TimeWindow } from "../types";
import { supabase } from "../lib/supabase";
import { LEADERBOARD } from "../config/constants";

function getTimeWindowStart(window: TimeWindow): string | null {
  if (window === "all-time") return null;
  const now = new Date();
  if (window === "daily") {
    now.setHours(0, 0, 0, 0);
  } else {
    // weekly: start of the week (Monday)
    const day = now.getDay();
    const diff = day === 0 ? 6 : day - 1;
    now.setDate(now.getDate() - diff);
    now.setHours(0, 0, 0, 0);
  }
  return now.toISOString();
}

export function useLeaderboard() {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<GameMode>("calories");
  const [timeWindow, setTimeWindow] = useState<TimeWindow>("all-time");

  const fetchLeaderboard = useCallback(async () => {
    if (!supabase) return;

    setLoading(true);
    try {
      let query = supabase
        .from("leaderboard")
        .select("*")
        .eq("mode", mode)
        .order("best_streak", { ascending: false })
        .limit(LEADERBOARD.PAGE_SIZE);

      const start = getTimeWindowStart(timeWindow);
      if (start) {
        query = query.gte("created_at", start);
      }

      const { data, error } = await query;
      if (error) throw error;
      setEntries(data || []);
    } catch (err) {
      console.error("Failed to fetch leaderboard:", err);
    } finally {
      setLoading(false);
    }
  }, [mode, timeWindow]);

  useEffect(() => {
    fetchLeaderboard();
  }, [fetchLeaderboard]);

  const submitScore = useCallback(
    async (nickname: string, bestStreak: number, scoreMode: GameMode) => {
      if (!supabase) return false;

      try {
        const { error } = await supabase.from("leaderboard").insert({
          nickname: nickname.trim(),
          mode: scoreMode,
          best_streak: bestStreak,
        });
        if (error) throw error;
        await fetchLeaderboard();
        return true;
      } catch (err) {
        console.error("Failed to submit score:", err);
        return false;
      }
    },
    [fetchLeaderboard],
  );

  return {
    entries,
    loading,
    mode,
    setMode,
    timeWindow,
    setTimeWindow,
    submitScore,
    refresh: fetchLeaderboard,
  };
}

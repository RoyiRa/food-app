-- Higher or Lower: Food Edition - Leaderboard Schema

CREATE TABLE leaderboard (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  nickname TEXT NOT NULL CHECK (char_length(nickname) BETWEEN 2 AND 20),
  mode TEXT NOT NULL CHECK (mode IN ('calories', 'protein')),
  best_streak INTEGER NOT NULL CHECK (best_streak > 0),
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- Index for ranking queries (mode + streak descending)
CREATE INDEX idx_leaderboard_mode_streak ON leaderboard (mode, best_streak DESC);

-- Index for time-window filtering
CREATE INDEX idx_leaderboard_created_at ON leaderboard (created_at DESC);

-- Enable Row Level Security
ALTER TABLE leaderboard ENABLE ROW LEVEL SECURITY;

-- Anyone can read
CREATE POLICY "Public read access" ON leaderboard
  FOR SELECT USING (true);

-- Anyone can insert (anon key)
CREATE POLICY "Public insert access" ON leaderboard
  FOR INSERT WITH CHECK (true);

-- No update or delete

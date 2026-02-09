import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import type { GameSettings, Screen } from "./types";
import { HomeScreen } from "./components/home/HomeScreen";
import { GameScreen } from "./components/game/GameScreen";
import { LeaderboardScreen } from "./components/leaderboard/LeaderboardScreen";

const screenVariants = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 },
};

export default function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [settings, setSettings] = useState<GameSettings>({
    mode: "calories",
    hardMode: false,
  });

  const handleStartGame = (s: GameSettings) => {
    setSettings(s);
    setScreen("game");
  };

  return (
    <div className="h-full w-full max-w-lg mx-auto">
      <AnimatePresence mode="wait">
        {screen === "home" && (
          <motion.div
            key="home"
            className="h-full"
            variants={screenVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.2 }}
          >
            <HomeScreen
              onStartGame={handleStartGame}
              onViewLeaderboard={() => setScreen("leaderboard")}
            />
          </motion.div>
        )}
        {screen === "game" && (
          <motion.div
            key={`game-${settings.mode}-${settings.hardMode}`}
            className="h-full"
            variants={screenVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.2 }}
          >
            <GameScreen
              settings={settings}
              onBack={() => setScreen("home")}
              onViewLeaderboard={() => setScreen("leaderboard")}
            />
          </motion.div>
        )}
        {screen === "leaderboard" && (
          <motion.div
            key="leaderboard"
            className="h-full"
            variants={screenVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.2 }}
          >
            <LeaderboardScreen onBack={() => setScreen("home")} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

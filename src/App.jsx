import { useState } from "react";
import { Routes, Route, useNavigate, useParams, Navigate } from "react-router-dom";

import { SettingsProvider } from "./context/SettingsContext";
import SettingsForm from "./components/SettingForm";
import GameOverPortal from "./components/GameOverPortal";

import StartPage from "./pages/StartPage";
import GamePage from "./pages/GamePage";
import ResultPage from "./pages/ResultPage";

// --- Wrapper для StartPage ---
function StartPageWrapper({ onOpenSettings }) {
  const { userId } = useParams();
  const navigate = useNavigate();

  return (
    <StartPage
      userId={userId}
      onStart={() => navigate(`/user/${userId}/game`)}
      onOpenSettings={onOpenSettings}
    />
  );
}

// --- Wrapper для GamePage ---
function GamePageWrapper({ setGameStats, setIsGameOver, gameKey }) {
  const { userId } = useParams();
  const navigate = useNavigate();

  return (
    <GamePage
      key={gameKey}
      onFinish={(stats) => {
        setGameStats({ ...stats, userId });
        setIsGameOver(true);
        navigate(`/user/${userId}/result`);
      }}
    />
  );
}

// --- Wrapper для ResultPage ---
function ResultPageWrapper({ gameStats, setGameKey }) {
  const { userId } = useParams();
  const navigate = useNavigate();

  return (
    <ResultPage
      result={gameStats}
      onRestart={() => {
        setGameKey(k => k + 1); // нове слово
        navigate(`/user/${userId}/game`);
      }}
    />
  );
}

function App() {
  const [showSettings, setShowSettings] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);
  const [gameStats, setGameStats] = useState(null);
  const [gameKey, setGameKey] = useState(1); // перезапуск гри

  return (
    <SettingsProvider>
      <div className="app-container">
        <Routes>
          {/* Redirect з "/" на користувача 1 за замовчуванням */}
          <Route path="/" element={<Navigate to="/user/1" replace />} />

          {/* StartPage */}
          <Route
            path="/user/:userId"
            element={<StartPageWrapper onOpenSettings={() => setShowSettings(true)} />}
          />

          {/* GamePage */}
          <Route
            path="/user/:userId/game"
            element={
              <GamePageWrapper
                setGameStats={setGameStats}
                setIsGameOver={setIsGameOver}
                gameKey={gameKey}
              />
            }
          />

          {/* ResultPage */}
          <Route
            path="/user/:userId/result"
            element={
              <ResultPageWrapper
                gameStats={gameStats}
                setGameKey={setGameKey}
              />
            }
          />
        </Routes>

        {/* Модалка налаштувань */}
        {showSettings && <SettingsForm onClose={() => setShowSettings(false)} />}

        {/* Portal Game Over */}
        <GameOverPortal
          isOpen={isGameOver}
          stats={gameStats}
          onClose={() => setIsGameOver(false)}
          onNext={() => {
            setIsGameOver(false);
            setGameKey(k => k + 1);
            if (gameStats?.userId) window.location.href = `/user/${gameStats.userId}/game`;
          }}
        />
      </div>
    </SettingsProvider>
  );
}

export default App;

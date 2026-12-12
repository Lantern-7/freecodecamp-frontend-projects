import { useCallback, useEffect, useState } from 'react';
import { Board } from './components/Board';
import { GameControls } from './components/GameControls';
import { Header } from './components/Header';
import { Scoreboard } from './components/Scoreboard';
import { useTheme } from './hooks/useTheme';
import { playDrawSound, playWinSound } from './utils/sound';

const SCORES_STORAGE_KEY = 'ttt-scores';
const SOUND_STORAGE_KEY = 'ttt-sound';
const EMPTY_SCORES = { X: 0, O: 0, draw: 0 };

function getInitialScores() {
  if (typeof window === 'undefined') {
    return { ...EMPTY_SCORES };
  }

  try {
    const raw = window.localStorage.getItem(SCORES_STORAGE_KEY);
    if (!raw) {
      return { ...EMPTY_SCORES };
    }

    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') {
      return { ...EMPTY_SCORES };
    }

    return {
      X: Number.isFinite(parsed.X) && parsed.X >= 0 ? parsed.X : 0,
      O: Number.isFinite(parsed.O) && parsed.O >= 0 ? parsed.O : 0,
      draw: Number.isFinite(parsed.draw) && parsed.draw >= 0 ? parsed.draw : 0,
    };
  } catch {
    return { ...EMPTY_SCORES };
  }
}

function getInitialSoundEnabled() {
  if (typeof window === 'undefined') {
    return false;
  }

  try {
    return window.localStorage.getItem(SOUND_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [variant, setVariant] = useState('classic');
  const [mode, setMode] = useState('pvp');
  const [difficulty, setDifficulty] = useState('hard');
  const [humanMark, setHumanMark] = useState('X');
  const [scores, setScores] = useState(getInitialScores);
  const [soundEnabled, setSoundEnabled] = useState(getInitialSoundEnabled);

  useEffect(() => {
    try {
      window.localStorage.setItem(SCORES_STORAGE_KEY, JSON.stringify(scores));
    } catch {
      // Ignore storage write errors
    }
  }, [scores]);

  useEffect(() => {
    try {
      window.localStorage.setItem(SOUND_STORAGE_KEY, String(soundEnabled));
    } catch {
      // Ignore storage write errors
    }
  }, [soundEnabled]);

  const handleGameEnd = useCallback(
    (result) => {
      if (!result || !result.outcome) {
        return;
      }

      if (result.outcome === 'X' || result.outcome === 'O') {
        setScores((prev) => ({
          ...prev,
          [result.outcome]: prev[result.outcome] + 1,
        }));
        playWinSound(soundEnabled);
      } else if (result.outcome === 'draw') {
        setScores((prev) => ({
          ...prev,
          draw: prev.draw + 1,
        }));
        playDrawSound(soundEnabled);
      }
    },
    [soundEnabled]
  );

  const handleClearScores = useCallback(() => {
    setScores({ ...EMPTY_SCORES });
  }, []);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => !prev);
  }, []);

  const boardKey = `${variant}-${mode}-${difficulty}-${humanMark}`;

  return (
    <div className="app-shell">
      <div className="app-container">
        <Header
          theme={theme}
          onToggleTheme={toggleTheme}
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
        />

        <main className="app-main">
          <GameControls
            variant={variant}
            onVariantChange={setVariant}
            mode={mode}
            onModeChange={setMode}
            difficulty={difficulty}
            onDifficultyChange={setDifficulty}
            humanMark={humanMark}
            onHumanMarkChange={setHumanMark}
          />

          <Scoreboard
            scores={scores}
            mode={mode}
            humanMark={humanMark}
            onClearScores={handleClearScores}
          />

          <Board
            key={boardKey}
            variant={variant}
            mode={mode}
            difficulty={difficulty}
            humanMark={humanMark}
            soundEnabled={soundEnabled}
            onGameEnd={handleGameEnd}
          />
        </main>
      </div>
    </div>
  );
}

export default App;
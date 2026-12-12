import { useCallback, useEffect, useState } from 'react';
import { Board } from './components/Board';
import { GameControls } from './components/GameControls';
import { Header } from './components/Header';
import { Scoreboard } from './components/Scoreboard';
import { useTheme } from './hooks/useTheme';
import { playDrawSound, playWinSound } from './utils/sound';

const SCORES_STORAGE_KEY = 'ttt-scores';
const STREAKS_STORAGE_KEY = 'ttt-streaks';
const SOUND_STORAGE_KEY = 'ttt-sound';
const EMPTY_SCORES = { X: 0, O: 0, draw: 0 };
const EMPTY_STREAKS = { current: 0, best: 0, lastWinner: null };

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

function getInitialStreaks() {
  if (typeof window === 'undefined') {
    return { ...EMPTY_STREAKS };
  }

  try {
    const raw = window.localStorage.getItem(STREAKS_STORAGE_KEY);
    if (!raw) {
      return { ...EMPTY_STREAKS };
    }

    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') {
      return { ...EMPTY_STREAKS };
    }

    return {
      current: Number.isFinite(parsed.current) && parsed.current >= 0 ? parsed.current : 0,
      best: Number.isFinite(parsed.best) && parsed.best >= 0 ? parsed.best : 0,
      lastWinner: parsed.lastWinner === 'X' || parsed.lastWinner === 'O' ? parsed.lastWinner : null,
    };
  } catch {
    return { ...EMPTY_STREAKS };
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
  const [streaks, setStreaks] = useState(getInitialStreaks);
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
      window.localStorage.setItem(STREAKS_STORAGE_KEY, JSON.stringify(streaks));
    } catch {
      // Ignore storage write errors
    }
  }, [streaks]);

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
        setStreaks((prev) => {
          if (mode === 'ai') {
            if (result.outcome === humanMark) {
              const nextCurrent = prev.current + 1;
              return {
                current: nextCurrent,
                best: Math.max(prev.best, nextCurrent),
                lastWinner: humanMark,
              };
            }
            return { ...prev, current: 0, lastWinner: null };
          }

          const nextCurrent = prev.lastWinner === result.outcome ? prev.current + 1 : 1;
          return {
            current: nextCurrent,
            best: Math.max(prev.best, nextCurrent),
            lastWinner: result.outcome,
          };
        });
        playWinSound(soundEnabled);
      } else if (result.outcome === 'draw') {
        setScores((prev) => ({
          ...prev,
          draw: prev.draw + 1,
        }));
        setStreaks((prev) => ({ ...prev, current: 0, lastWinner: null }));
        playDrawSound(soundEnabled);
      }
    },
    [humanMark, mode, soundEnabled]
  );

  const handleClearScores = useCallback(() => {
    setScores({ ...EMPTY_SCORES });
    setStreaks({ ...EMPTY_STREAKS });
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
            streaks={streaks}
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
import { useEffect } from 'react';
import { Scoreboard } from './Scoreboard';

function getOutcomeTitle(outcome, mode, humanMark) {
  if (outcome === 'draw') {
    return 'Draw Game';
  }
  if (outcome === 'X' || outcome === 'O') {
    if (mode === 'ai') {
      return outcome === humanMark ? 'You Win!' : 'Computer Wins!';
    }
    return `Player ${outcome} Wins!`;
  }
  return 'Match Scoreboard';
}

export function ScoreboardModal({
  isOpen,
  outcome,
  scores,
  streaks,
  mode,
  humanMark,
  onClearScores,
  onClose,
  onPlayAgain,
  onChangeSettings,
}) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const title = getOutcomeTitle(outcome, mode, humanMark);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="scoreboard-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div className="modal-card">
        <div className="modal-header">
          <div>
            <span className="modal-eyebrow">Match Complete</span>
            <h2 id="scoreboard-modal-title" className="modal-title">
              {title}
            </h2>
          </div>

          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close scoreboard"
            title="Close scoreboard"
          >
            ✕
          </button>
        </div>

        <Scoreboard
          scores={scores}
          streaks={streaks}
          mode={mode}
          humanMark={humanMark}
          onClearScores={onClearScores}
        />

        <div className="modal-actions">
          <button
            type="button"
            className="btn-secondary"
            onClick={onChangeSettings}
          >
            Change Settings
          </button>
          <button
            type="button"
            className="btn-primary"
            onClick={onPlayAgain}
          >
            Play Again
          </button>
        </div>
      </div>
    </div>
  );
}

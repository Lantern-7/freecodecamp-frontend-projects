export function Scoreboard({
  scores = { X: 0, O: 0, draw: 0 },
  streaks = { current: 0, best: 0, lastWinner: null },
  mode = 'pvp',
  humanMark = 'X',
  onClearScores,
}) {
  const xCount = Number.isFinite(scores?.X) ? scores.X : 0;
  const oCount = Number.isFinite(scores?.O) ? scores.O : 0;
  const drawCount = Number.isFinite(scores?.draw) ? scores.draw : 0;
  const totalGames = xCount + oCount + drawCount;

  const currentStreak = Number.isFinite(streaks?.current) ? streaks.current : 0;
  const bestStreak = Number.isFinite(streaks?.best) ? streaks.best : 0;
  const lastWinner = streaks?.lastWinner;

  const isAiMode = mode === 'ai';
  const xRoleLabel = isAiMode ? (humanMark === 'X' ? 'You (AI: O)' : 'Computer (AI)') : 'Player 1';
  const oRoleLabel = isAiMode ? (humanMark === 'O' ? 'You (AI: X)' : 'Computer (AI)') : 'Player 2';

  const primaryWins = isAiMode ? (humanMark === 'X' ? xCount : oCount) : xCount;
  const winRate = totalGames > 0 ? Math.round((primaryWins / totalGames) * 100) : 0;
  const winRateLabel = isAiMode ? 'Your Win Rate' : 'X Win Rate';

  return (
    <section className="scoreboard" aria-label="Match scoreboard">
      <div className="scoreboard-grid" role="list">
        <div className="score-card score-card--x" role="listitem">
          <span className="score-card__mark" aria-hidden="true">
            X
          </span>
          <span className="score-card__label">Player X · {xRoleLabel}</span>
          <strong className="score-card__value">{xCount}</strong>
        </div>

        <div className="score-card score-card--draw" role="listitem">
          <span className="score-card__mark" aria-hidden="true">
            =
          </span>
          <span className="score-card__label">Draws</span>
          <strong className="score-card__value">{drawCount}</strong>
        </div>

        <div className="score-card score-card--o" role="listitem">
          <span className="score-card__mark" aria-hidden="true">
            O
          </span>
          <span className="score-card__label">Player O · {oRoleLabel}</span>
          <strong className="score-card__value">{oCount}</strong>
        </div>
      </div>

      {totalGames > 0 && (
        <>
          <div className="scoreboard-stats" aria-label="Streak and win-rate stats">
            <div className="stat-pill">
              <span className="stat-pill__label">Current Streak</span>
              <strong className="stat-pill__value">
                {currentStreak}
                {!isAiMode && lastWinner ? ` (${lastWinner})` : ''}
              </strong>
            </div>
            <div className="stat-pill">
              <span className="stat-pill__label">Best Streak</span>
              <strong className="stat-pill__value">{bestStreak}</strong>
            </div>
            <div className="stat-pill">
              <span className="stat-pill__label">{winRateLabel}</span>
              <strong className="stat-pill__value">{winRate}%</strong>
            </div>
          </div>

          <div className="scoreboard-footer">
            <span className="scoreboard-total">
              Total games played: <strong>{totalGames}</strong>
            </span>
            <button
              type="button"
              className="btn-ghost btn-sm"
              onClick={onClearScores}
            >
              Clear scoreboard
            </button>
          </div>
        </>
      )}
    </section>
  );
}

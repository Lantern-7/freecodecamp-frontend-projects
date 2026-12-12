export function Scoreboard({
  scores = { X: 0, O: 0, draw: 0 },
  mode = 'pvp',
  humanMark = 'X',
  onClearScores,
}) {
  const xCount = Number.isFinite(scores?.X) ? scores.X : 0;
  const oCount = Number.isFinite(scores?.O) ? scores.O : 0;
  const drawCount = Number.isFinite(scores?.draw) ? scores.draw : 0;
  const totalGames = xCount + oCount + drawCount;

  const isAiMode = mode === 'ai';
  const xRoleLabel = isAiMode ? (humanMark === 'X' ? 'You (AI: O)' : 'Computer (AI)') : 'Player 1';
  const oRoleLabel = isAiMode ? (humanMark === 'O' ? 'You (AI: X)' : 'Computer (AI)') : 'Player 2';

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
      )}
    </section>
  );
}
import { GameControls } from './GameControls';

export function GameOverview({
  variant,
  onVariantChange,
  mode,
  onModeChange,
  difficulty,
  onDifficultyChange,
  humanMark,
  onHumanMarkChange,
  onStartGame,
}) {
  return (
    <section className="overview-panel" aria-label="Game setup and overview">
      <div className="overview-intro">
        <span className="overview-badge">Match Setup</span>
        <h2 className="overview-title">Choose Your Rules &amp; Opponent</h2>
        <p className="overview-desc">
          {variant === 'bolt'
            ? 'Bolt Mode: Each player keeps up to 3 marks on the board. Placing a 4th removes your oldest mark—no draws!'
            : 'Classic Mode: Align 3 marks horizontally, vertically, or diagonally to win.'}
        </p>
      </div>

      <GameControls
        variant={variant}
        onVariantChange={onVariantChange}
        mode={mode}
        onModeChange={onModeChange}
        difficulty={difficulty}
        onDifficultyChange={onDifficultyChange}
        humanMark={humanMark}
        onHumanMarkChange={onHumanMarkChange}
      />

      <div className="overview-actions">
        <button
          type="button"
          className="btn-primary btn-lg"
          onClick={onStartGame}
        >
          Continue to Game →
        </button>
      </div>
    </section>
  );
}

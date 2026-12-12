const DIFFICULTY_OPTIONS = [
  { value: 'easy', label: 'Easy' },
  { value: 'medium', label: 'Medium' },
  { value: 'hard', label: 'Unbeatable' },
];

const MARK_OPTIONS = [
  { value: 'X', label: 'Play as X (1st)' },
  { value: 'O', label: 'Play as O (2nd)' },
];

export function GameControls({
  mode = 'pvp',
  onModeChange,
  difficulty = 'hard',
  onDifficultyChange,
  humanMark = 'X',
  onHumanMarkChange,
}) {
  const isAiMode = mode === 'ai';

  return (
    <section className="game-controls" aria-label="Game mode and AI settings">
      <div className="control-group">
        <span className="control-label" id="mode-group-label">
          Mode
        </span>
        <div
          className="segmented-control"
          role="group"
          aria-labelledby="mode-group-label"
        >
          <button
            type="button"
            className={`segmented-btn ${mode === 'pvp' ? 'is-active' : ''}`}
            aria-pressed={mode === 'pvp'}
            onClick={() => onModeChange?.('pvp')}
          >
            2 Players
          </button>
          <button
            type="button"
            className={`segmented-btn ${mode === 'ai' ? 'is-active' : ''}`}
            aria-pressed={mode === 'ai'}
            onClick={() => onModeChange?.('ai')}
          >
            vs Computer
          </button>
        </div>
      </div>

      {isAiMode && (
        <>
          <div className="control-group">
            <span className="control-label" id="difficulty-group-label">
              Difficulty
            </span>
            <div
              className="chip-group"
              role="group"
              aria-labelledby="difficulty-group-label"
            >
              {DIFFICULTY_OPTIONS.map((option) => {
                const active = difficulty === option.value;
                return (
                  <button
                    type="button"
                    key={option.value}
                    className={`chip-btn ${active ? 'is-active' : ''}`}
                    aria-pressed={active}
                    onClick={() => onDifficultyChange?.(option.value)}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="control-group">
            <span className="control-label" id="side-group-label">
              Your Side
            </span>
            <div
              className="chip-group"
              role="group"
              aria-labelledby="side-group-label"
            >
              {MARK_OPTIONS.map((option) => {
                const active = humanMark === option.value;
                return (
                  <button
                    type="button"
                    key={option.value}
                    className={`chip-btn ${active ? 'is-active' : ''}`}
                    aria-pressed={active}
                    onClick={() => onHumanMarkChange?.(option.value)}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}
    </section>
  );
}
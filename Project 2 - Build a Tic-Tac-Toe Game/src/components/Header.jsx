export function Header({
  theme = 'light',
  onToggleTheme,
  soundEnabled = false,
  onToggleSound,
}) {
  const isDark = theme === 'dark';

  return (
    <header className="site-header" aria-label="Application header">
      <div className="site-header__inner">
        <div className="brand">
          <img
            src="/favicon.svg"
            alt=""
            className="brand-favicon"
            width="44"
            height="32"
            aria-hidden="true"
          />
          <div className="brand-copy">
            <h1 className="brand-title">Tic-Tac-Toe</h1>
            <p className="brand-subtitle">Strategy, Time Travel &amp; Minimax AI</p>
          </div>
        </div>

        <div className="header-actions" role="group" aria-label="Display and audio controls">
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleSound}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            title={soundEnabled ? 'Sound On (click to mute)' : 'Sound Off (click to enable)'}
          >
            <span className="icon-btn__glyph" aria-hidden="true">
              {soundEnabled ? '♪' : '×♪'}
            </span>
            <span className="icon-btn__label">{soundEnabled ? 'Sound On' : 'Muted'}</span>
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-pressed={isDark}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Dark Theme (switch to Light)' : 'Light Theme (switch to Dark)'}
          >
            <span className="icon-btn__glyph" aria-hidden="true">
              {isDark ? '☀' : '☾'}
            </span>
            <span className="icon-btn__label">{isDark ? 'Light' : 'Dark'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
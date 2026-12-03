export function Header({ theme, onToggleTheme, onRefresh, onOpenAbout, loading, isStale }) {
  return (
    <header className="app-header">
      <div className="brand">
        <h1>Currency Converter</h1>
        <p>Daily FX rates &amp; historical trends across 160+ currencies</p>
      </div>

      <div className="header-actions">
        <span
          className={`status-pill ${isStale ? 'is-stale' : ''}`}
          title={isStale ? 'Showing cached offline rates' : 'Connected to live rate feed'}
        >
          <span className="status-dot" aria-hidden="true" />
          {isStale ? 'Cached' : 'Live'}
        </span>

        <button
          type="button"
          className="icon-btn"
          onClick={onOpenAbout}
          aria-label="About this project"
        >
          About
        </button>

        <button
          type="button"
          className="icon-btn"
          onClick={onRefresh}
          disabled={loading}
          aria-label="Refresh exchange rates"
        >
          <span className={loading ? 'spin' : ''} aria-hidden="true">
            ↻
          </span>
          Refresh
        </button>

        <button
          type="button"
          className="icon-btn"
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          <span aria-hidden="true">{theme === 'dark' ? '☀️' : '🌙'}</span>
          {theme === 'dark' ? 'Light' : 'Dark'}
        </button>
      </div>
    </header>
  );
}
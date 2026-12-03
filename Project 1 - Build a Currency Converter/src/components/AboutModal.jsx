import { useEffect } from 'react';

const HIGHLIGHTS = [
  {
    title: 'Dual-API Resilience',
    description:
      'Daily rates from ExchangeRate-API with automatic fallback to @fawazahmed0/currency-api and localStorage caching for offline recovery.',
  },
  {
    title: 'Custom SVG Trend Engine',
    description:
      'Interactive 7D, 30D, and 90D charts built with pure SVG—trend-aware colors, axis bounds, and hover tooltips with zero chart libraries.',
  },
  {
    title: 'Portfolio-Grade UX',
    description:
      'Shareable URL state (?from=&to=&amount=), keyboard-accessible currency search, light/dark themes, and Vitest + Testing Library tests.',
  },
];

export function AboutModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        onClose();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="card modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="about-modal-title"
      >
        <div className="modal-header">
          <div>
            <span className="hero-badge">freeCodeCamp · Project 1</span>
            <h2 id="about-modal-title" className="section-title">
              About Currency Converter
            </h2>
            <p className="about-subtitle">
              Real-time FX rates for Ethiopian Birr (ETB) &amp; 160+ currencies, built with React
              (JSX), Vite, and modern CSS.
            </p>
          </div>

          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close about dialog"
          >
            ×
          </button>
        </div>

        <div className="about-grid">
          {HIGHLIGHTS.map((item) => (
            <article key={item.title} className="about-item">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>

        <div className="modal-footer">
          <a
            className="github-link"
            href="https://github.com/Lantern-7/freecodecamp-frontend-projects/tree/main/Project%201%20-%20Build%20a%20Currency%20Converter"
            target="_blank"
            rel="noopener noreferrer"
          >
            View Source on GitHub ↗
          </a>
          <button type="button" className="icon-btn" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

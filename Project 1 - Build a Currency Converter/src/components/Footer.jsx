export function Footer() {
  return (
    <footer className="app-footer">
      <span>
        Rates by{' '}
        <a
          href="https://www.exchangerate-api.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          ExchangeRate-API
        </a>
        {' · '}Historical snapshots via{' '}
        <a
          href="https://github.com/fawazahmed0/exchange-api"
          target="_blank"
          rel="noopener noreferrer"
        >
          exchange-api
        </a>
      </span>
      <span>Built with React &amp; Vite</span>
    </footer>
  );
}
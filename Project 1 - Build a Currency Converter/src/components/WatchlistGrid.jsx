import { getCurrencyFlag } from '../data/currencyMeta';
import { formatCurrency, formatRate } from '../utils/format';

export function WatchlistGrid({
  amount,
  from,
  to,
  rates,
  currencies,
  watchlist,
  onSelectTarget,
  onAddCurrency,
  onRemoveCurrency,
}) {
  const numericAmount = Number(amount);
  const validAmount = amount !== '' && Number.isFinite(numericAmount) && numericAmount >= 0;

  const availableToAdd = Object.keys(currencies)
    .filter((code) => !watchlist.includes(code))
    .sort();

  return (
    <section className="card" aria-label="Pinned Currency Watchlist">
      <div className="section-header">
        <h2 className="section-title">Watchlist Comparison</h2>

        <div className="watchlist-controls">
          <select
            className="watchlist-add-select"
            aria-label="Add currency to watchlist"
            value=""
            onChange={(e) => {
              if (e.target.value) onAddCurrency(e.target.value);
            }}
          >
            <option value="">+ Add currency</option>
            {availableToAdd.map((code) => (
              <option key={code} value={code}>
                {code} — {currencies[code]}
              </option>
            ))}
          </select>
        </div>
      </div>

      {watchlist.length === 0 ? (
        <p className="stat-item">No currencies pinned. Use &ldquo;+ Add currency&rdquo; above.</p>
      ) : (
        <div className="watchlist-grid">
          {watchlist.map((code) => {
            const unitRate = code === from ? 1 : rates[code];
            const converted =
              validAmount && typeof unitRate === 'number' ? numericAmount * unitRate : null;

            return (
              <div
                key={code}
                role="button"
                tabIndex={0}
                className={`watchlist-item ${code === to ? 'is-active' : ''}`}
                onClick={() => onSelectTarget(code)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectTarget(code);
                  }
                }}
              >
                <div className="watchlist-top">
                  <span className="watchlist-pair">
                    <span aria-hidden="true">{getCurrencyFlag(code)}</span>
                    {code}
                  </span>

                  <button
                    type="button"
                    className="watchlist-remove"
                    aria-label={`Remove ${code} from watchlist`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemoveCurrency(code);
                    }}
                  >
                    ×
                  </button>
                </div>

                <div className="watchlist-amount tabular-nums">
                  {converted !== null ? formatCurrency(converted, code) : '—'}
                </div>

                <div className="watchlist-rate tabular-nums">
                  {typeof unitRate === 'number'
                    ? `1 ${from} = ${formatRate(unitRate)} ${code}`
                    : 'Rate unavailable'}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
import { useState } from 'react';
import { CurrencySelect } from './CurrencySelect';
import { formatCurrency, formatRate, formatUpdatedTime } from '../utils/format';

const PRESET_AMOUNTS = ['100', '1000', '10000'];

export function ConverterCard({
  amount,
  from,
  to,
  currencies,
  rates,
  loading,
  error,
  isStale,
  updatedAt,
  source,
  onAmountChange,
  onFromChange,
  onToChange,
  onSwap,
}) {
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);

  const numericAmount = Number(amount);
  const isValidAmount = amount !== '' && Number.isFinite(numericAmount) && numericAmount >= 0;
  const unitRate = from === to ? 1 : rates[to];
  const inverseRate = from !== to && typeof unitRate === 'number' && unitRate > 0 ? 1 / unitRate : null;
  const convertedValue = isValidAmount && typeof unitRate === 'number' ? numericAmount * unitRate : null;

  function handleAmountInput(e) {
    const val = e.target.value;
    // Allow empty string or valid non-negative decimal input
    if (val === '' || /^\d*\.?\d*$/.test(val)) {
      onAmountChange(val);
    }
  }

  async function handleCopy() {
    if (convertedValue === null) return;
    const text = formatCurrency(convertedValue, to);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard errors in unsupported environments
    }
  }

  async function handleShare() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShared(true);
      setTimeout(() => setShared(false), 1800);
    } catch {
      // Ignore clipboard errors in unsupported environments
    }
  }

  return (
    <section className="card converter-card" aria-label="Currency Converter">
      <div>
        <label className="field-label" htmlFor="amount-input">
          Amount
        </label>
        <input
          id="amount-input"
          type="text"
          inputMode="decimal"
          className="amount-input tabular-nums"
          placeholder="0.00"
          value={amount}
          onChange={handleAmountInput}
        />

        <div className="preset-row" aria-label="Quick amounts">
          {PRESET_AMOUNTS.map((preset) => (
            <button
              key={preset}
              type="button"
              className={`preset-chip tabular-nums ${amount === preset ? 'active' : ''}`}
              onClick={() => onAmountChange(preset)}
            >
              {Number(preset).toLocaleString()}
            </button>
          ))}
        </div>
      </div>

      <div className="pair-row">
        <CurrencySelect
          id="from-currency"
          label="From"
          value={from}
          currencies={currencies}
          onChange={onFromChange}
        />

        <button
          type="button"
          className="swap-btn"
          onClick={onSwap}
          aria-label="Swap currencies"
          title="Swap currencies"
        >
          ⇄
        </button>

        <CurrencySelect
          id="to-currency"
          label="To"
          value={to}
          currencies={currencies}
          onChange={onToChange}
        />
      </div>

      {error && (
        <div className="banner-error" role="alert">
          {error}
        </div>
      )}

      {isStale && !error && (
        <div className="banner-stale" role="status">
          Offline mode: showing your most recently cached rates.
        </div>
      )}

      <div className="result-box" aria-live="polite">
        <div className="result-header">
          <div className="result-value tabular-nums">
            {loading && convertedValue === null ? (
              <span className="skeleton skeleton-value" aria-label="Loading conversion" />
            ) : convertedValue !== null ? (
              formatCurrency(convertedValue, to)
            ) : (
              '—'
            )}
          </div>

          <div className="result-actions">
            <button
              type="button"
              className="copy-btn"
              onClick={handleCopy}
              disabled={convertedValue === null}
            >
              {copied ? 'Copied!' : 'Copy'}
            </button>

            <button
              type="button"
              className="copy-btn"
              onClick={handleShare}
              title="Copy shareable conversion link"
            >
              {shared ? 'Link copied!' : 'Share'}
            </button>
          </div>
        </div>

        <div className="result-meta tabular-nums">
          <div className="rate-pair-lines">
            <span>
              {typeof unitRate === 'number'
                ? `1 ${from} = ${formatRate(unitRate)} ${to}`
                : 'Rate unavailable'}
            </span>
            {inverseRate !== null && (
              <span className="inverse-rate">
                1 {to} = {formatRate(inverseRate)} {from}
              </span>
            )}
          </div>
          <span>
            {updatedAt ? `Updated ${formatUpdatedTime(updatedAt)}` : ''}
            {source ? ` · ${source}` : ''}
          </span>
        </div>
      </div>
    </section>
  );
}
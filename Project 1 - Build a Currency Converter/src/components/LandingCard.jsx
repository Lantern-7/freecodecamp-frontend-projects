import { useState, useRef } from 'react';
import { CurrencySelect } from './CurrencySelect';

const LANDING_PRESETS = ['10', '100', '1000'];

export function LandingCard({
  amount,
  from,
  to,
  currencies,
  onAmountChange,
  onFromChange,
  onToChange,
  onSwap,
  onStart,
}) {
  const [validationError, setValidationError] = useState('');
  const amountInputRef = useRef(null);

  function handleAmountInput(e) {
    const val = e.target.value;
    if (val === '' || /^\d*\.?\d*$/.test(val)) {
      onAmountChange(val);
      if (validationError) setValidationError('');
    }
  }

  function handlePresetClick(preset) {
    onAmountChange(preset);
    if (validationError) setValidationError('');
  }

  function handleSubmit(e) {
    e.preventDefault();
    const numeric = Number(amount);
    if (amount === '' || !Number.isFinite(numeric) || numeric <= 0) {
      setValidationError('Please enter an amount greater than 0 or select a quick preset.');
      amountInputRef.current?.focus();
      return;
    }
    onStart();
  }

  return (
    <section className="landing-wrap" aria-label="Welcome to Currency Converter">
      <form className="card landing-card landing-split" onSubmit={handleSubmit} noValidate>
        <h2 className="landing-title">Currency Converter</h2>

        <div className="landing-intro">
          <div className="landing-header">
            <p className="landing-overview">
              Convert between <strong>Ethiopian Birr (ETB)</strong> and 160+ global currencies using
              live daily foreign exchange rates. Enter an amount below to unlock instant
              conversions, interactive 7D, 30D, and 90D historical trend charts, and a customizable
              multi-currency watchlist with automatic offline caching.
            </p>
          </div>

          <div className="landing-illustration">
            <img
              src="/hero-fx.jpg"
              alt="Currency conversion cards with USD, EUR, Ethiopian Birr, and an upward trend chart"
              className="landing-hero-img"
              width="800"
              height="450"
              fetchPriority="high"
            />
          </div>
        </div>

        <div className="landing-form-pane">
          <div>
            <label className="field-label" htmlFor="landing-amount-input">
              Amount
            </label>
            <input
              ref={amountInputRef}
              id="landing-amount-input"
              type="text"
              inputMode="decimal"
              className="amount-input tabular-nums"
              placeholder="Enter amount (e.g. 100)"
              value={amount}
              onChange={handleAmountInput}
            />

            <div className="preset-row" role="group" aria-label="Quick amount presets">
              {LANDING_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  aria-pressed={amount === preset}
                  className={`preset-chip tabular-nums ${amount === preset ? 'active' : ''}`}
                  onClick={() => handlePresetClick(preset)}
                >
                  {Number(preset).toLocaleString()}
                </button>
              ))}
            </div>
          </div>

          <div className="pair-row">
            <CurrencySelect
              id="landing-from-currency"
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
              id="landing-to-currency"
              label="To"
              value={to}
              currencies={currencies}
              onChange={onToChange}
            />
          </div>

          {validationError && (
            <div className="banner-error" role="alert">
              {validationError}
            </div>
          )}

          <button type="submit" className="primary-btn">
            Convert &amp; View Trends →
          </button>
        </div>
      </form>
    </section>
  );
}

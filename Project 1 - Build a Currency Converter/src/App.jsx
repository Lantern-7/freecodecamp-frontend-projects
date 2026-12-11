import { useEffect, useRef, useState } from 'react';
import { DEFAULT_WATCHLIST } from './data/currencyMeta';
import { useLocalStorage } from './hooks/useLocalStorage';
import { hasInitialUrlParams, useUrlSync } from './hooks/useUrlSync';
import { useExchangeRates } from './hooks/useExchangeRates';
import { useRateHistory } from './hooks/useRateHistory';
import { Header } from './components/Header';
import { LandingCard } from './components/LandingCard';
import { ConverterCard } from './components/ConverterCard';
import { RateChart } from './components/RateChart';
import { WatchlistGrid } from './components/WatchlistGrid';
import { AboutModal } from './components/AboutModal';
import { Footer } from './components/Footer';

function getSystemTheme() {
  if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}

export default function App() {
  const [theme, setTheme] = useLocalStorage('cc_theme_v1', getSystemTheme);
  const [watchlist, setWatchlist] = useLocalStorage('cc_watchlist_v1', DEFAULT_WATCHLIST);
  const [chartDays, setChartDays] = useState(30);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [isDetailed, setIsDetailed] = useState(() => hasInitialUrlParams());
  const [isExitingLanding, setIsExitingLanding] = useState(false);

  const detailedMainRef = useRef(null);

  const { from, to, amount, setFrom, setTo, setAmount, swapCurrencies } = useUrlSync(
    {
      from: 'USD',
      to: 'ETB',
      amount: '',
    },
    isDetailed
  );

  const { currencies, rates, loading, error, isStale, updatedAt, source, refresh } =
    useExchangeRates(from);

  const { series, loading: historyLoading, error: historyError } = useRateHistory(
    from,
    to,
    chartDays
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  function handleToggleTheme() {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }

  function handleAddWatchlist(code) {
    setWatchlist((prev) => (prev.includes(code) ? prev : [...prev, code]));
  }

  function handleRemoveWatchlist(code) {
    setWatchlist((prev) => prev.filter((item) => item !== code));
  }

  function handleStartDetailed() {
    if (isExitingLanding) return;
    setIsExitingLanding(true);
    setTimeout(() => {
      setIsDetailed(true);
      setIsExitingLanding(false);
      requestAnimationFrame(() => {
        detailedMainRef.current?.focus();
      });
    }, 200);
  }

  return (
    <div className="app-shell">
      <Header
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onRefresh={refresh}
        onOpenAbout={() => setAboutOpen(true)}
        loading={loading}
        isStale={isStale}
      />

      {!isDetailed ? (
        <div className={`landing-stage ${isExitingLanding ? 'is-exiting' : ''}`}>
          <LandingCard
            amount={amount}
            from={from}
            to={to}
            currencies={currencies}
            onAmountChange={setAmount}
            onFromChange={setFrom}
            onToChange={setTo}
            onSwap={swapCurrencies}
            onStart={handleStartDetailed}
          />
        </div>
      ) : (
        <>
          <main
            ref={detailedMainRef}
            tabIndex={-1}
            className="dashboard-grid detailed-enter"
          >
            <ConverterCard
              amount={amount}
              from={from}
              to={to}
              currencies={currencies}
              rates={rates}
              loading={loading}
              error={error}
              isStale={isStale}
              updatedAt={updatedAt}
              source={source}
              onAmountChange={setAmount}
              onFromChange={setFrom}
              onToChange={setTo}
              onSwap={swapCurrencies}
            />

            <RateChart
              from={from}
              to={to}
              series={series}
              days={chartDays}
              loading={historyLoading}
              error={historyError}
              onDaysChange={setChartDays}
            />
          </main>

          <div className="detailed-enter-delayed">
            <WatchlistGrid
              amount={amount}
              from={from}
              to={to}
              rates={rates}
              currencies={currencies}
              watchlist={watchlist}
              onSelectTarget={setTo}
              onAddCurrency={handleAddWatchlist}
              onRemoveCurrency={handleRemoveWatchlist}
            />
          </div>
        </>
      )}

      <AboutModal isOpen={aboutOpen} onClose={() => setAboutOpen(false)} />

      <Footer />
    </div>
  );
}

import { useState, useEffect, useCallback } from 'react';
import { fetchCurrencyList, fetchLatestRates } from '../api/exchangeApi';
import { FALLBACK_CURRENCIES } from '../data/currencyMeta';

 // Fetches currency names and latest exchange rates for `baseCurrency`.
export function useExchangeRates(baseCurrency = 'USD') {
  const [currencies, setCurrencies] = useState(FALLBACK_CURRENCIES);
  const [rates, setRates] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isStale, setIsStale] = useState(false);
  const [updatedAt, setUpdatedAt] = useState('');
  const [source, setSource] = useState('');
  const [refreshTick, setRefreshTick] = useState(0);

  // Load full currency list once on mount
  useEffect(() => {
    const controller = new AbortController();

    fetchCurrencyList(controller.signal)
      .then((list) => {
        if (list && Object.keys(list).length > 0) {
          setCurrencies(list);
        }
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          // Keep FALLBACK_CURRENCIES if list fetch fails
        }
      });

    return () => controller.abort();
  }, []);

  // Load latest rates whenever baseCurrency or refreshTick changes
  useEffect(() => {
    const controller = new AbortController();
    const forceRefresh = refreshTick > 0;

    setLoading(true);
    setError(null);

    fetchLatestRates(baseCurrency, { forceRefresh, signal: controller.signal })
      .then((data) => {
        setRates(data.rates || {});
        setUpdatedAt(data.updatedAt || '');
        setSource(data.source || '');
        setIsStale(Boolean(data.isStale));
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setError(err.message || 'Failed to load exchange rates.');
        setLoading(false);
      });

    return () => controller.abort();
  }, [baseCurrency, refreshTick]);

  const refresh = useCallback(() => {
    setRefreshTick((t) => t + 1);
  }, []);

  return {
    currencies,
    rates,
    loading,
    error,
    isStale,
    updatedAt,
    source,
    refresh,
  };
}
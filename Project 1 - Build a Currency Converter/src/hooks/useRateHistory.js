import { useState, useEffect } from 'react';
import { fetchRateHistory } from '../api/exchangeApi';

 // Fetches historical exchange rate snapshots for (from -> to) over `days`.
 
export function useRateHistory(from, to, days = 30) {
  const [series, setSeries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!from || !to) return;

    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetchRateHistory(from, to, days, controller.signal)
      .then((data) => {
        setSeries(data);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setSeries([]);
        setError(err.message || 'Unable to load historical trend.');
        setLoading(false);
      });

    return () => controller.abort();
  }, [from, to, days]);

  return { series, loading, error };
}
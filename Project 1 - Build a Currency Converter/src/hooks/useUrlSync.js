import { useState, useEffect, useCallback } from 'react';

const CURRENCY_CODE_RE = /^[A-Z]{3}$/;

export function hasInitialUrlParams() {
  try {
    const params = new URLSearchParams(window.location.search);
    return params.has('from') || params.has('to') || params.has('amount');
  } catch {
    return false;
  }
}

function readInitialState(defaults) {
  try {
    const params = new URLSearchParams(window.location.search);
    const rawFrom = params.get('from')?.toUpperCase();
    const rawTo = params.get('to')?.toUpperCase();
    const rawAmount = params.get('amount');

    const from = CURRENCY_CODE_RE.test(rawFrom || '') ? rawFrom : defaults.from;
    const to = CURRENCY_CODE_RE.test(rawTo || '') ? rawTo : defaults.to;

    const parsedAmount = Number(rawAmount);
    const amount =
      rawAmount !== null && rawAmount !== '' && Number.isFinite(parsedAmount) && parsedAmount >= 0
        ? rawAmount
        : defaults.amount;

    return { from, to, amount };
  } catch {
    return defaults;
  }
}

/**
 * Syncs converter state (from, to, amount) with URL query parameters when `syncEnabled` is true.
 */
export function useUrlSync(
  defaults = { from: 'USD', to: 'ETB', amount: '' },
  syncEnabled = true
) {
  const [state, setState] = useState(() => readInitialState(defaults));

  useEffect(() => {
    if (!syncEnabled) return;

    try {
      const params = new URLSearchParams(window.location.search);
      params.set('from', state.from);
      params.set('to', state.to);
      if (state.amount !== '') {
        params.set('amount', state.amount);
      } else {
        params.delete('amount');
      }

      const nextUrl = `${window.location.pathname}?${params.toString()}${window.location.hash}`;
      window.history.replaceState(null, '', nextUrl);
    } catch {
      // Ignore history errors in restricted environments
    }
  }, [state.from, state.to, state.amount, syncEnabled]);

  const setFrom = useCallback((from) => {
    setState((prev) => ({ ...prev, from: from.toUpperCase() }));
  }, []);

  const setTo = useCallback((to) => {
    setState((prev) => ({ ...prev, to: to.toUpperCase() }));
  }, []);

  const setAmount = useCallback((amount) => {
    setState((prev) => ({ ...prev, amount }));
  }, []);

  const swapCurrencies = useCallback(() => {
    setState((prev) => ({ ...prev, from: prev.to, to: prev.from }));
  }, []);

  return {
    from: state.from,
    to: state.to,
    amount: state.amount,
    setFrom,
    setTo,
    setAmount,
    swapCurrencies,
  };
}

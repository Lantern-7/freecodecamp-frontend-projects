import { useState, useEffect } from 'react';

/**
 * Drop-in replacement for useState that persists state to localStorage.
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key);
      if (stored !== null) {
        return JSON.parse(stored);
      }
    } catch {
      // Ignore storage/parse errors and fall back to initialValue
    }
    return typeof initialValue === 'function' ? initialValue() : initialValue;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore quota or private-browsing errors
    }
  }, [key, value]);

  return [value, setValue];
}
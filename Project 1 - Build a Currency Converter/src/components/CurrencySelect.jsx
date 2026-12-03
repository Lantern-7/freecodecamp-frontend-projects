import { useState, useRef, useEffect, useMemo } from 'react';
import { getCurrencyFlag, POPULAR_CURRENCIES } from '../data/currencyMeta';

export function CurrencySelect({ id, label, value, currencies, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const containerRef = useRef(null);
  const searchInputRef = useRef(null);

  // Sort popular currencies first, then alphabetically by code
  const sortedCodes = useMemo(() => {
    const popularSet = new Set(POPULAR_CURRENCIES);
    const allCodes = Object.keys(currencies);
    const popular = POPULAR_CURRENCIES.filter((code) => allCodes.includes(code));
    const rest = allCodes.filter((code) => !popularSet.has(code)).sort();
    return [...popular, ...rest];
  }, [currencies]);

  const filteredCodes = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return sortedCodes;
    return sortedCodes.filter((code) => {
      const name = (currencies[code] || '').toLowerCase();
      return code.toLowerCase().includes(q) || name.includes(q);
    });
  }, [sortedCodes, currencies, query]);

  // Close when clicking outside
  useEffect(() => {
    if (!isOpen) return;
    function handlePointerDown(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, [isOpen]);

  // Focus search input when opened
  useEffect(() => {
    if (isOpen) {
      setActiveIndex(0);
      searchInputRef.current?.focus();
    } else {
      setQuery('');
    }
  }, [isOpen]);

  function selectCode(code) {
    onChange(code);
    setIsOpen(false);
  }

  function handleKeyDown(e) {
    if (!isOpen) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
        e.preventDefault();
        setIsOpen(true);
      }
      return;
    }

    if (e.key === 'Escape') {
      e.preventDefault();
      setIsOpen(false);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => Math.min(prev + 1, filteredCodes.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => Math.max(prev - 1, 0));
    } else if (e.key === 'Enter' && filteredCodes[activeIndex]) {
      e.preventDefault();
      selectCode(filteredCodes[activeIndex]);
    }
  }

  return (
    <div className="currency-select" ref={containerRef} onKeyDown={handleKeyDown}>
      <label className="field-label" htmlFor={id}>
        {label}
      </label>

      <button
        id={id}
        type="button"
        className="currency-trigger"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((o) => !o)}
      >
        <span className="currency-trigger-main">
          <span aria-hidden="true">{getCurrencyFlag(value)}</span>
          <span className="currency-code">{value}</span>
          <span className="currency-name">{currencies[value] || value}</span>
        </span>
        <span aria-hidden="true">▾</span>
      </button>

      {isOpen && (
        <div className="currency-dropdown">
          <input
            ref={searchInputRef}
            type="text"
            className="currency-search"
            placeholder="Search code or name (e.g. ETB, Birr)..."
            aria-label={`Search ${label} currency`}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
          />

          <ul className="currency-list" role="listbox" aria-label={label}>
            {filteredCodes.length === 0 ? (
              <li className="currency-option" aria-disabled="true">
                No matching currency
              </li>
            ) : (
              filteredCodes.map((code, idx) => (
                <li
                  key={code}
                  role="option"
                  aria-selected={code === value}
                  className={`currency-option ${code === value ? 'is-selected' : ''} ${
                    idx === activeIndex ? 'is-active' : ''
                  }`}
                  onClick={() => selectCode(code)}
                  onMouseEnter={() => setActiveIndex(idx)}
                >
                  <span aria-hidden="true">{getCurrencyFlag(code)}</span>
                  <span className="currency-code">{code}</span>
                  <span className="currency-name">{currencies[code]}</span>
                </li>
              ))
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
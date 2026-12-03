import { describe, it, expect } from 'vitest';
import { formatCurrency, formatRate, computePeriodStats } from '../utils/format';

describe('formatCurrency', () => {
  it('formats valid USD and ETB amounts', () => {
    expect(formatCurrency(100, 'USD')).toContain('100.00');
    expect(formatCurrency(12450.5, 'ETB')).toContain('12,450.50');
  });

  it('returns dash for non-numeric input', () => {
    expect(formatCurrency('abc', 'USD')).toBe('—');
  });
});

describe('formatRate', () => {
  it('uses up to 4 decimals for rates >= 1 and up to 6 decimals for rates < 1', () => {
    expect(formatRate(124.53219)).toBe('124.5322');
    expect(formatRate(0.0080314)).toBe('0.008031');
  });

  it('returns dash for zero or invalid rates', () => {
    expect(formatRate(0)).toBe('—');
    expect(formatRate(-5)).toBe('—');
  });
});

describe('computePeriodStats', () => {
  it('calculates min, max, and percentage change', () => {
    const series = [
      { date: '2026-11-01', rate: 100 },
      { date: '2026-11-15', rate: 110 },
      { date: '2026-11-30', rate: 105 },
    ];
    const stats = computePeriodStats(series);
    expect(stats.min).toBe(100);
    expect(stats.max).toBe(110);
    expect(stats.changePct).toBeCloseTo(5, 4);
  });

  it('handles empty series gracefully', () => {
    expect(computePeriodStats([])).toEqual({
      min: null,
      max: null,
      changePct: null,
    });
  });
});
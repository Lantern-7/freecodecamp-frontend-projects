/**
 * Formats a numeric amount using the browser's Intl.NumberFormat.
 * Falls back to plain decimal + code if an exotic currency code is unsupported.
 */
export function formatCurrency(amount, code = 'USD') {
  const numeric = Number(amount);
  if (!Number.isFinite(numeric)) return '—';

  try {
    return new Intl.NumberFormat(undefined, {
      style: 'currency',
      currency: code,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(numeric);
  } catch {
    return `${numeric.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })} ${code}`;
  }
}

/**
 * Formats an exchange rate with adaptive precision:
 * - >= 1: 4 decimal places (e.g. 124.5320)
 * - < 1:  6 decimal places (e.g. 0.008031 for ETB -> USD)
 */
export function formatRate(rate) {
  const numeric = Number(rate);
  if (!Number.isFinite(numeric) || numeric <= 0) return '—';

  const decimals = numeric >= 1 ? 4 : 6;
  return numeric.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: decimals,
  });
}

/**
 * Computes summary statistics for a historical rate series:
 * [{ date: 'YYYY-MM-DD', rate: number }, ...]
 */
export function computePeriodStats(series) {
  if (!Array.isArray(series) || series.length === 0) {
    return { min: null, max: null, changePct: null };
  }

  let min = series[0].rate;
  let max = series[0].rate;

  for (const point of series) {
    if (point.rate < min) min = point.rate;
    if (point.rate > max) max = point.rate;
  }

  const first = series[0].rate;
  const last = series[series.length - 1].rate;
  const changePct = first > 0 ? ((last - first) / first) * 100 : null;

  return { min, max, changePct };
}

/**
 * Formats a UTC date/timestamp into a readable local string.
 */
export function formatUpdatedTime(isoOrUtcString) {
  if (!isoOrUtcString) return '';
  const date = new Date(isoOrUtcString);
  if (Number.isNaN(date.getTime())) return '';

  return date.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}
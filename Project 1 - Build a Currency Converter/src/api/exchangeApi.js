import { FALLBACK_CURRENCIES } from '../data/currencyMeta';

const PRIMARY_BASE_URL = 'https://open.er-api.com/v6/latest';
const CDN_BASE_URL = 'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api';

const RATES_TTL_MS = 60 * 60 * 1000; // 1 hour (respects open.er-api.com daily/rate limits)
const CURRENCIES_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours
const HISTORY_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours

function readCache(key, ttlMs, allowStale = false) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    const isExpired = Date.now() - parsed.cachedAt > ttlMs;
    if (isExpired && !allowStale) return null;
    return { ...parsed.data, isStale: isExpired };
  } catch {
    return null;
  }
}

function writeCache(key, data) {
  try {
    localStorage.setItem(
      key,
      JSON.stringify({ cachedAt: Date.now(), data })
    );
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

/**
 * Fetches full currency names (e.g. { ETB: "Ethiopian Birr", USD: "US Dollar" }).
 */
export async function fetchCurrencyList(signal) {
  const cacheKey = 'cc_currencies_v1';
  const cached = readCache(cacheKey, CURRENCIES_TTL_MS);
  if (cached) return cached;

  try {
    const res = await fetch(`${CDN_BASE_URL}@latest/v1/currencies.min.json`, { signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const raw = await res.json();

    const normalized = {};
    for (const [code, name] of Object.entries(raw)) {
      if (code.length === 3 && name) {
        normalized[code.toUpperCase()] = name;
      }
    }

    writeCache(cacheKey, normalized);
    return normalized;
  } catch (err) {
    if (err.name === 'AbortError') throw err;
    return readCache(cacheKey, CURRENCIES_TTL_MS, true) ?? FALLBACK_CURRENCIES;
  }
}

/**
 * Fetches latest exchange rates for `base`:
 * 1. Fresh localStorage cache (< 1h)
 * 2. Primary: open.er-api.com (ExchangeRate-API Open Access)
 * 3. Fallback: @fawazahmed0/currency-api@latest on jsDelivr
 * 4. Stale localStorage cache (offline resilience)
 */
export async function fetchLatestRates(base = 'USD', { forceRefresh = false, signal } = {}) {
  const normalizedBase = base.toUpperCase();
  const cacheKey = `cc_rates_${normalizedBase}_v1`;

  if (!forceRefresh) {
    const cached = readCache(cacheKey, RATES_TTL_MS);
    if (cached) return cached;
  }

  // 1) Primary: ExchangeRate-API Open Access
  try {
    const res = await fetch(`${PRIMARY_BASE_URL}/${normalizedBase}`, { signal });
    if (!res.ok) throw new Error(`Primary HTTP ${res.status}`);
    const json = await res.json();

    if (json.result !== 'success' || !json.rates) {
      throw new Error(json['error-type'] || 'Primary API returned non-success');
    }

    const payload = {
      base: normalizedBase,
      rates: json.rates,
      updatedAt: json.time_last_update_utc || new Date().toISOString(),
      source: 'ExchangeRate-API',
      isStale: false,
    };

    writeCache(cacheKey, payload);
    return payload;
  } catch (primaryErr) {
    if (primaryErr.name === 'AbortError') throw primaryErr;

    // 2) Fallback: @fawazahmed0/currency-api
    try {
      const lower = normalizedBase.toLowerCase();
      const res = await fetch(`${CDN_BASE_URL}@latest/v1/currencies/${lower}.min.json`, { signal });
      if (!res.ok) throw new Error(`Fallback HTTP ${res.status}`);
      const json = await res.json();
      const rawRates = json[lower];
      if (!rawRates) throw new Error('Fallback payload missing rates');

      const rates = {};
      for (const [code, val] of Object.entries(rawRates)) {
        if (code.length === 3 && typeof val === 'number') {
          rates[code.toUpperCase()] = val;
        }
      }

      const payload = {
        base: normalizedBase,
        rates,
        updatedAt: json.date || new Date().toISOString(),
        source: 'Exchange-API (Fallback)',
        isStale: false,
      };

      writeCache(cacheKey, payload);
      return payload;
    } catch (fallbackErr) {
      if (fallbackErr.name === 'AbortError') throw fallbackErr;

      // 3) Stale cache fallback if offline
      const stale = readCache(cacheKey, RATES_TTL_MS, true);
      if (stale) return { ...stale, isStale: true };

      throw new Error('Unable to load exchange rates. Please check your connection.');
    }
  }
}

/**
 * Generates evenly spaced YYYY-MM-DD dates ending today for historical sampling.
 */
function buildSampleDates(days) {
  const pointCount = days <= 7 ? 7 : days <= 30 ? 10 : 12;
  const today = new Date();
  const dates = [];

  for (let i = pointCount - 1; i >= 0; i--) {
    const offset = Math.round((i / (pointCount - 1)) * days);
    const d = new Date(today);
    d.setUTCDate(d.getUTCDate() - offset);
    dates.push(d.toISOString().slice(0, 10));
  }

  return [...new Set(dates)];
}

/**
 * Fetches historical exchange rate snapshots for (from -> to) over `days` (7, 30, or 90).
 */
export async function fetchRateHistory(from, to, days = 30, signal) {
  const fromCode = from.toUpperCase();
  const toCode = to.toUpperCase();

  if (fromCode === toCode) {
    const today = new Date().toISOString().slice(0, 10);
    return [{ date: today, rate: 1 }];
  }

  const cacheKey = `cc_history_${fromCode}_${toCode}_${days}_v1`;
  const cached = readCache(cacheKey, HISTORY_TTL_MS);
  if (cached?.series) return cached.series;

  const dates = buildSampleDates(days);
  const fromLower = fromCode.toLowerCase();
  const toLower = toCode.toLowerCase();

  const results = await Promise.allSettled(
    dates.map(async (date, index) => {
      // Use @latest for the final point (today) in case today's dated tag isn't published yet
      const tag = index === dates.length - 1 ? 'latest' : date;
      const url = `${CDN_BASE_URL}@${tag}/v1/currencies/${fromLower}.min.json`;
      const res = await fetch(url, { signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      const rate = json?.[fromLower]?.[toLower];
      if (typeof rate !== 'number') throw new Error('Rate missing');
      return { date: json.date || date, rate };
    })
  );

  // If the request was aborted, bubble up AbortError cleanly
  if (signal?.aborted) {
    throw new DOMException('Aborted', 'AbortError');
  }

  const series = results
    .filter((r) => r.status === 'fulfilled')
    .map((r) => r.value);

  if (series.length < 2) {
    const stale = readCache(cacheKey, HISTORY_TTL_MS, true);
    if (stale?.series) return stale.series;
    throw new Error('Historical trend data unavailable for this pair.');
  }

  writeCache(cacheKey, { series });
  return series;
}
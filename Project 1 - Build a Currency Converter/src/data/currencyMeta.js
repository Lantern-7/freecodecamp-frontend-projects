/**
 * Visual metadata and sensible defaults for currencies.
 * Falls back gracefully when a currency code is not in this map.
 */
export const CURRENCY_FLAGS = {
  ETB: '🇪🇹',
  USD: '🇺🇸',
  EUR: '🇪🇺',
  GBP: '🇬🇧',
  AED: '🇦🇪',
  SAR: '🇸🇦',
  JPY: '🇯🇵',
  CAD: '🇨🇦',
  AUD: '🇦🇺',
  CHF: '🇨🇭',
  CNY: '🇨🇳',
  INR: '🇮🇳',
  KES: '🇰🇪',
  ZAR: '🇿🇦',
  NGN: '🇳🇬',
  EGP: '🇪🇬',
  TRY: '🇹🇷',
  KRW: '🇰🇷',
  SGD: '🇸🇬',
  SEK: '🇸🇪',
  NOK: '🇳🇴',
  BRL: '🇧🇷',
  MXN: '🇲🇽',
};

/** Default currencies shown in the Watchlist comparison grid. */
export const DEFAULT_WATCHLIST = ['ETB', 'EUR', 'GBP', 'AED', 'JPY', 'CAD'];

/** Currencies pinned near the top of the searchable dropdown. */
export const POPULAR_CURRENCIES = ['USD', 'ETB', 'EUR', 'GBP', 'AED', 'SAR', 'JPY', 'CAD'];

/**
 * Fallback currency names used if the currency-list endpoint is unreachable
 * before the first successful fetch.
 */
export const FALLBACK_CURRENCIES = {
  USD: 'United States Dollar',
  ETB: 'Ethiopian Birr',
  EUR: 'Euro',
  GBP: 'British Pound Sterling',
  AED: 'United Arab Emirates Dirham',
  SAR: 'Saudi Riyal',
  JPY: 'Japanese Yen',
  CAD: 'Canadian Dollar',
  AUD: 'Australian Dollar',
  CHF: 'Swiss Franc',
  CNY: 'Chinese Yuan',
  KES: 'Kenyan Shilling',
};

export function getCurrencyFlag(code) {
  return CURRENCY_FLAGS[code?.toUpperCase()] ?? '🌐';
}
# Currency Converter

A responsive, portfolio-grade Currency Converter built with **React (JSX)**, **Vite**, and **modern CSS**, featuring full support for **Ethiopian Birr (`ETB`)** alongside 160+ global currencies.

## Features
- **Live Daily FX Rates:** Powered by [ExchangeRate-API Open Access](https://www.exchangerate-api.com) with automatic fallback to [`@fawazahmed0/currency-api`](https://github.com/fawazahmed0/exchange-api).
- **Offline & Rate-Limit Resilience:** `localStorage` caching (1h rates, 24h currency names, 6h historical) with stale-cache recovery when offline.
- **7D / 30D / 90D Historical Trend Chart:** Custom interactive `<svg>` area/line chart with hover tooltips, period High/Low, and `% Change` badges.
- **Multi-Currency Watchlist:** Pin and compare multiple currencies simultaneously (defaulting to `ETB`, `EUR`, `GBP`, `AED`, `JPY`, `CAD`).
- **Searchable Currency Combobox:** Keyboard-accessible dropdown (`ArrowUp`, `ArrowDown`, `Enter`, `Escape`) with popular currencies pinned at the top.
- **Shareable URL State & Theme:** Syncs `?from=&to=&amount=` to the URL and supports system/manual Light & Dark mode.

## Getting Started

```bash
npm install
npm run dev
```

## Running Tests & Production Build

```bash
npm test
npm run build
```

## Attribution
- Latest exchange rates by [ExchangeRate-API](https://www.exchangerate-api.com)
- Historical rate snapshots via [fawazahmed0/exchange-api](https://github.com/fawazahmed0/exchange-api)
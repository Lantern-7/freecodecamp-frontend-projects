<div align="center">

# 💱 Currency Converter (FX Rate Desk)

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://fx-rate-desk.vercel.app)
[![React](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Vitest](https://img.shields.io/badge/Vitest-3.0-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)](https://vitest.dev/)
[![Testing Library](https://img.shields.io/badge/Testing_Library-React-E33332?style=for-the-badge&logo=testinglibrary&logoColor=white)](https://testing-library.com/)
[![freeCodeCamp](https://img.shields.io/badge/freeCodeCamp-Project_1-0A0A23?style=for-the-badge&logo=freecodecamp&logoColor=white)](https://www.freecodecamp.org/)

<p align="center">
  🌐 <b>Live Application:</b> <a href="https://fx-rate-desk.vercel.app">https://fx-rate-desk.vercel.app</a><br/>
  A responsive, portfolio-grade Currency Converter built with <b>React 19</b>, <b>Vite 6</b>, and <b>modern CSS</b>, featuring first-class support for <b>Ethiopian Birr (<code>ETB</code>)</b> alongside 160+ global currencies.
</p>

[Overview](#-overview) • [Features](#-features) • [Architecture](#-architecture--data-flow) • [Project Structure](#-project-structure) • [Getting Started](#-getting-started) • [Testing](#-testing)

</div>

---

## 📖 Overview

<p align="justify">
<strong>Currency Converter (FX Rate Desk)</strong> is Project 1 of the <strong>freeCodeCamp Frontend Certification</strong> series. Beyond basic two-currency conversion, it is engineered for real-world reliability and polished UX—featuring a welcoming landing view (<code>LandingCard</code>) that transitions smoothly into a full workspace with dual-provider API fallback, tiered <code>localStorage</code> caching with offline recovery, a custom zero-dependency <code>&lt;svg&gt;</code> historical trend chart, a multi-currency watchlist, an About modal, and shareable URL state.
</p>

---

## ✨ Features

- **Live Daily FX Rates & Automatic Fallback:**  
  Fetches real-time exchange rates from [ExchangeRate-API Open Access](https://www.exchangerate-api.com) and automatically falls back to [`@fawazahmed0/currency-api`](https://github.com/fawazahmed0/exchange-api) if the primary provider is unavailable or rate-limited.
- **Offline & Rate-Limit Resilience:**  
  Tiered `localStorage` caching (`1h` for live rates, `24h` for currency names/metadata, `6h` for historical series) with automatic stale-cache recovery when offline.
- **Interactive 7D / 30D / 90D Historical Trend Chart:**  
  Custom `<svg>` area/line chart (`RateChart.jsx`) with interactive hover tooltips, period High/Low indicators, and `% Change` badges.
- **Multi-Currency Watchlist:**  
  Pin and compare multiple target currencies simultaneously (`WatchlistGrid.jsx`), pre-configured with `ETB`, `EUR`, `GBP`, `AED`, `JPY`, and `CAD` and persisted to `localStorage`.
- **Keyboard-Accessible Searchable Combobox:**  
  Custom currency selector (`CurrencySelect.jsx`) supporting instant filtering, pinned popular currencies, and full keyboard navigation (`ArrowUp`, `ArrowDown`, `Enter`, `Escape`).
- **Landing Experience, About Modal & URL State Sync:**  
  Starts with an editorial `LandingCard` (or jumps straight into the converter when `?from=&to=&amount=` URL params are present), syncs state via `useUrlSync.js`, includes an `AboutModal`, and supports system-aware or manual Light & Dark mode.

---

## 🏗️ Architecture & Data Flow

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ 1. PRESENTATION LAYER (React 19 Components)                                  │
│    Header · LandingCard · ConverterCard · RateChart · WatchlistGrid · Modal  │
└──────────────────────────────────────┬───────────────────────────────────────┘
                                       │
                                       ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│ 2. STATE & CUSTOM HOOKS (src/hooks/)                                         │
│    ├─► useExchangeRates  (live rates, loading/error & stale-cache state)     │
│    ├─► useRateHistory    (7D / 30D / 90D historical FX series)               │
│    ├─► useUrlSync        (syncs ?from=&to=&amount= to browser URL)           │
│    └─► useLocalStorage   (persists theme & currency watchlist)               │
└──────────────────────────────────────┬───────────────────────────────────────┘
                                       │
                                       ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│ 3. DATA & RESILIENCE LAYER (src/api/exchangeApi.js)                          │
│    ├─► Primary Provider  ──► ExchangeRate-API Open Access                    │
│    ├─► Fallback Provider ──► @fawazahmed0/currency-api (on failure/limit)    │
│    └─► Tiered Cache      ──► localStorage (1h Rates | 6h History | 24h Meta) │
└──────────────────────────────────────────────────────────────────────────────┘
```

---

## 📂 Project Structure

```plaintext
Project 1 - Build a Currency Converter/
├── public/
│   ├── favicon.svg                    # App favicon
│   └── hero-fx.jpg                    # Landing view hero graphic
├── src/
│   ├── __tests__/
│   │   ├── App.test.jsx               # End-to-end app shell & flow tests
│   │   ├── ConverterCard.test.jsx     # Converter interactions & calculation tests
│   │   └── format.test.js             # Utility & formatting unit tests
│   ├── api/
│   │   └── exchangeApi.js             # FX fetching & primary/fallback orchestration
│   ├── components/
│   │   ├── AboutModal.jsx             # App info, data sources & cache details modal
│   │   ├── ConverterCard.jsx          # Main conversion inputs, swap & rate display
│   │   ├── CurrencySelect.jsx         # Searchable, keyboard-accessible combobox
│   │   ├── Footer.jsx                 # Attribution & status footer
│   │   ├── Header.jsx                 # Branding, About trigger & Light/Dark toggle
│   │   ├── LandingCard.jsx            # Entry hero view before entering workspace
│   │   ├── RateChart.jsx              # Custom SVG 7D/30D/90D trend chart
│   │   └── WatchlistGrid.jsx          # Multi-currency comparison cards
│   ├── data/
│   │   └── currencyMeta.js            # Popular currencies & metadata
│   ├── hooks/
│   │   ├── useExchangeRates.js        # Live rates fetching & cache state
│   │   ├── useLocalStorage.js         # Persistent state hook
│   │   ├── useRateHistory.js          # Historical FX series hook
│   │   └── useUrlSync.js              # ?from=&to=&amount= URL synchronization
│   ├── styles/
│   │   └── tokens.css                 # Theme variables & design tokens
│   ├── test/
│   │   └── setup.js                   # Testing Library & jsdom setup
│   ├── utils/
│   │   └── format.js                  # Currency & percentage formatting helpers
│   ├── App.jsx                        # Root application layout & transitions
│   ├── index.css                      # Global styles
│   └── main.jsx                       # React entry point
├── index.html                         # HTML template
├── package.json                       # Dependencies & npm scripts
└── vite.config.js                     # Vite & Vitest configuration
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** `v18+` (recommended `v20+`)
- **npm**

### Installation & Local Development

1. **Navigate to the project directory:**
   ```bash
   cd "Project 1 - Build a Currency Converter"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Preview the production build locally:**
   ```bash
   npm run build
   npm run preview
   ```

---

## 🧪 Testing

<p align="justify">
The project uses <strong>Vitest 3</strong> with <strong>jsdom</strong> and <strong>React Testing Library</strong> to verify numeric formatting helpers, currency conversion calculations, and full app interactions.
</p>

```bash
npm test
```

| Test File | Coverage Focus |
| :--- | :--- |
| `src/__tests__/App.test.jsx` | Landing transition, theme toggle, modal & top-level integration |
| `src/__tests__/ConverterCard.test.jsx` | Conversion rendering, user input, swap & component interactions |
| `src/__tests__/format.test.js` | Currency formatting, numeric edge cases & display helpers |

---

## 📜 Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server with HMR |
| `npm run build` | Bundles the app into `dist/` for production |
| `npm run preview` | Serves the production `dist/` build locally |
| `npm test` | Runs the Vitest test suite (`vitest run`) |

---

## 🙏 Attribution

- **Latest Exchange Rates:** [ExchangeRate-API](https://www.exchangerate-api.com)
- **Historical & Fallback Rate Snapshots:** [fawazahmed0/exchange-api](https://github.com/fawazahmed0/exchange-api)

---

<div align="center">
  <a href="../README.md">⬅️ Back to Main Repository</a> • <a href="../Project%202%20-%20Build%20a%20Tic-Tac-Toe%20Game/README.md">Go to Project 2: Tic-Tac-Toe Game ➡️</a>
</div>

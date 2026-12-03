<div align="center">

# 💱 Currency Converter
**Live Demo:** [fx-rate-desk.vercel.app](https://fx-rate-desk.vercel.app)

[![React](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Vitest](https://img.shields.io/badge/Vitest-3.0-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)](https://vitest.dev/)
[![Testing Library](https://img.shields.io/badge/Testing_Library-React-E33332?style=for-the-badge&logo=testinglibrary&logoColor=white)](https://testing-library.com/)
[![freeCodeCamp](https://img.shields.io/badge/freeCodeCamp-Project_1-0A0A23?style=for-the-badge&logo=freecodecamp&logoColor=white)](https://www.freecodecamp.org/)

<p align="center">
  A responsive, portfolio-grade Currency Converter built with <b>React 19</b>, <b>Vite 6</b>, and <b>modern CSS</b>, featuring first-class support for <b>Ethiopian Birr (<code>ETB</code>)</b> alongside 160+ global currencies.
</p>

[Features](#-features) • [Architecture](#-architecture--data-flow) • [Project Structure](#-project-structure) • [Getting Started](#-getting-started) • [Testing](#-testing) • [Attribution](#-attribution)

</div>

---

## 📖 Overview

**Currency Converter** is Project 1 of the **freeCodeCamp Frontend Certification** series. Beyond basic two-currency conversion, it is engineered for real-world reliability and polished UX—featuring dual-provider API fallback, tiered `localStorage` caching with offline recovery, a custom zero-dependency `<svg>` historical trend chart, a multi-currency watchlist, and shareable URL state.

---

## ✨ Features

- **Live Daily FX Rates & Automatic Fallback:**  
  Fetches real-time exchange rates from [ExchangeRate-API Open Access](https://www.exchangerate-api.com) and automatically falls back to [`@fawazahmed0/currency-api`](https://github.com/fawazahmed0/exchange-api) if the primary provider is unavailable.
- **Offline & Rate-Limit Resilience:**  
  Tiered `localStorage` caching (`1h` for live rates, `24h` for currency metadata/names, `6h` for historical series) with automatic stale-cache recovery when offline.
- **Interactive 7D / 30D / 90D Historical Trend Chart:**  
  Custom `<svg>` area/line chart (`RateChart.jsx`) with interactive hover tooltips, period High/Low indicators, and `% Change` badges.
- **Multi-Currency Watchlist:**  
  Pin and compare multiple target currencies simultaneously (`WatchlistGrid.jsx`), pre-configured with `ETB`, `EUR`, `GBP`, `AED`, `JPY`, and `CAD`.
- **Keyboard-Accessible Searchable Combobox:**  
  Custom currency selector (`CurrencySelect.jsx`) supporting instant filtering, pinned popular currencies, and full keyboard navigation (`ArrowUp`, `ArrowDown`, `Enter`, `Escape`).
- **Shareable URL State & Theme Support:**  
  Automatically synchronizes `?from=&to=&amount=` query parameters to the browser URL (`useUrlSync.js`) and supports system-aware or manual Light & Dark mode via CSS design tokens.

---

## 🏗️ Architecture & Data Flow

```mermaid
flowchart TD
    UI["App.jsx (Header, ConverterCard, RateChart, WatchlistGrid)"]
    Hooks["Custom Hooks<br/>(useExchangeRates, useRateHistory, useUrlSync, useLocalStorage)"]
    API["src/api/exchangeApi.js"]
    Primary["Primary: ExchangeRate-API"]
    Fallback["Fallback: fawazahmed0/currency-api"]
    Cache["localStorage Cache<br/>(1h Rates | 6h History | 24h Names)"]

    UI <--> Hooks
    Hooks <--> API
    Hooks <--> Cache
    API --> Primary
    Primary -- "On Failure / Rate Limit" --> Fallback
    API -- "Offline" --> Cache
```

---

## 📂 Project Structure

```plaintext
Project 1 - Build a Currency Converter/
├── public/
│   └── favicon...                     # App favicon & static assets
├── src/
│   ├── __tests__/
│   │   ├── ConverterCard.test.jsx     # Component integration tests
│   │   └── format.test.js             # Utility & formatting unit tests
│   ├── api/
│   │   └── exchangeApi.js             # FX fetching & primary/fallback orchestration
│   ├── components/
│   │   ├── ConverterCard.jsx          # Main conversion inputs, swap & rate display
│   │   ├── CurrencySelect.jsx         # Searchable, keyboard-accessible combobox
│   │   ├── Footer.jsx                 # Attribution & status footer
│   │   ├── Header.jsx                 # Branding & Light/Dark theme toggle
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
│   ├── App.jsx                        # Root application layout
│   ├── index.css                      # Global styles
│   └── main.jsx                       # React entry point
├── index.html                         # HTML template
├── package.json                       # Dependencies & npm scripts
├── vite.config.js                     # Vite & Vitest configuration
└── README.md                          # Project documentation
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

The project uses **Vitest** with **jsdom** and **React Testing Library** to verify formatting utilities and interactive UI behavior.

```bash
npm test
```

| Test File | Coverage Focus |
| :--- | :--- |
| `src/__tests__/format.test.js` | Currency formatting, numeric edge cases, and display helpers |
| `src/__tests__/ConverterCard.test.jsx` | Conversion rendering, user input, and component interactions |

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
  <a href="../README.md">⬅️ Back to Main Repository</a>
</div>
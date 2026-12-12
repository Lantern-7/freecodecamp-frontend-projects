<div align="center">

# ⚛️ freeCodeCamp Frontend Projects

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Vitest](https://img.shields.io/badge/Vitest-3-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)](https://vitest.dev/)
[![Testing Library](https://img.shields.io/badge/Testing_Library-React-E33332?style=for-the-badge&logo=testinglibrary&logoColor=white)](https://testing-library.com/)
[![CSS3](https://img.shields.io/badge/CSS3-Design_Tokens-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](./LICENSE)

<p align="center">
  A curated collection of <b>5 responsive, accessible, and production-minded frontend applications</b> built for the <b>freeCodeCamp Frontend Certification</b> using <b>React 19</b>, <b>Vite 6</b>, <b>modern CSS</b>, and automated <b>Vitest</b> testing.
</p>

[Projects Roadmap](#-projects-roadmap) • [Repository Structure](#-repository-structure) • [Tech Stack](#-tech-stack) • [Getting Started](#-getting-started) • [License](#-license)

</div>

---

## 📌 About This Repository

<p align="justify">
This monorepo tracks my progression through the <strong>freeCodeCamp Frontend Certification</strong> (5-project track). Rather than stopping at minimal specification checklists, each project is engineered as an independent, self-contained <strong>React + Vite</strong> application emphasizing clean component architecture, resilient client-side state, keyboard-first accessibility, and automated test coverage.
</p>

- **Modular Architecture:** Separation of UI components, custom hooks, API clients, and pure domain logic.
- **Resilience & Persistence:** Client-side `localStorage` caching/persistence, API fallbacks, and URL state synchronization.
- **Accessibility & UX:** Full keyboard navigation, ARIA live regions, reduced-motion support, and Light/Dark theme tokens.
- **Automated Testing:** Unit and component integration tests powered by **Vitest**, **jsdom**, and **React Testing Library**.

---

## 🚀 Projects Roadmap

| # | Project | Key Highlights | Stack | Status | Links |
| :---: | :--- | :--- | :--- | :---: | :---: |
| **01** | **[Currency Converter](./Project%201%20-%20Build%20a%20Currency%20Converter)** | Live FX rates (`ETB` + 160+ currencies), API fallback, 7D/30D/90D SVG trend chart, multi-currency watchlist, offline `localStorage` cache, landing experience, URL sync, Vitest suite | `React 19`, `Vite 6`, `Vitest` | ✅ Live | [Docs](./Project%201%20-%20Build%20a%20Currency%20Converter/README.md) · [Live Demo](https://fx-rate-desk.vercel.app) |
| **02** | **[Tic-Tac-Toe Game](./Project%202%20-%20Build%20a%20Tic-Tac-Toe%20Game)** | 2-Player & vs Computer modes, Alpha-Beta Minimax AI (Easy/Medium/Unbeatable), time-travel move history & branching, SVG winning strike-through, Web Audio cues, persistent scoreboard & streaks, Light/Dark theme, Vitest suite | `React 19`, `Vite 6`, `Vitest` | ✅ Complete | [Docs](./Project%202%20-%20Build%20a%20Tic-Tac-Toe%20Game/README.md) |
| **03** | **Project 3** *(Coming Soon)* | Planned freeCodeCamp certification project | `React`, `Vite` | ⏳ Upcoming | — |
| **04** | **Project 4** *(Coming Soon)* | Planned freeCodeCamp certification project | `React`, `Vite` | ⏳ Upcoming | — |
| **05** | **Project 5** *(Coming Soon)* | Planned freeCodeCamp certification project | `React`, `Vite` | ⏳ Upcoming | — |

---

## 🏗️ Repository Structure

```plaintext
freecodecamp-frontend-projects/
│
├── LICENSE                                        # MIT License
├── README.md                                      # Main repository overview (this file)
│
├── Project 1 - Build a Currency Converter/        # Project 1: Currency Converter (FX Rate Desk)
│   ├── public/                                    # Static assets (favicon.svg, hero-fx.jpg)
│   ├── src/
│   │   ├── api/                                   # ExchangeRate-API client & fallback logic
│   │   ├── components/                            # LandingCard, ConverterCard, RateChart, WatchlistGrid, AboutModal, etc.
│   │   ├── data/                                  # Popular currencies & metadata
│   │   ├── hooks/                                 # useExchangeRates, useRateHistory, useUrlSync, useLocalStorage
│   │   ├── styles/                                # CSS design tokens (Light/Dark)
│   │   ├── test/                                  # Vitest + Testing Library setup
│   │   ├── utils/                                 # Currency & percentage formatting helpers
│   │   ├── __tests__/                             # App, ConverterCard & format test suites
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── README.md                                  # Detailed Project 1 documentation
│
└── Project 2 - Build a Tic-Tac-Toe Game/          # Project 2: Tic-Tac-Toe (React + Minimax AI)
    ├── docs/                                      # Architecture & blueprint documentation
    ├── public/                                    # Static assets (favicon.svg)
    ├── src/
    │   ├── components/                            # Board, GameOverview, GameControls, Header, Scoreboard, ScoreboardModal
    │   ├── hooks/                                 # useTheme (localStorage + prefers-color-scheme)
    │   ├── styles/                                # CSS design tokens (Light/Dark)
    │   ├── test/                                  # Vitest + Testing Library setup
    │   ├── utils/                                 # Alpha-Beta Minimax AI & Web Audio API synthesizer
    │   ├── __tests__/                             # App, Board & gameLogic test suites
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── README.md                                  # Detailed Project 2 documentation
```

---

## 🛠️ Tech Stack

| Category | Technologies |
| :--- | :--- |
| **UI Library** | React 19 (`react`, `react-dom`, Custom Hooks) |
| **Build Tooling** | Vite 6 (`@vitejs/plugin-react`) |
| **Styling & Design** | Modern CSS, Semantic Design Tokens (`tokens.css`), CSS Grid/Flexbox, SVG Graphics |
| **Browser APIs** | `localStorage`, History/URL Search Params, Web Audio API, `matchMedia` |
| **Testing** | Vitest 3, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`, `jsdom` |

---

## ⚡ Getting Started

Each project is self-contained with its own `package.json`, dependencies, and test suite.

### 1. Clone the Repository
```bash
git clone https://github.com/Lantern-7/freecodecamp-frontend-projects.git
cd freecodecamp-frontend-projects
```

### 2. Run a Project Locally
```bash
# Project 1 — Currency Converter
cd "Project 1 - Build a Currency Converter"
npm install
npm run dev

# Or Project 2 — Tic-Tac-Toe Game
cd "Project 2 - Build a Tic-Tac-Toe Game"
npm install
npm run dev
```

### 3. Run Tests & Production Build
```bash
npm test
npm run build
```

---

## 📄 License

This repository is licensed under the **MIT License** — see the [LICENSE](./LICENSE) file for details.

---

<div align="center">
  <sub>Built by <b>Ermiyas Getachew</b> (<a href="https://github.com/Lantern-7">@Lantern-7</a>) • freeCodeCamp Frontend Certification</sub>
</div>

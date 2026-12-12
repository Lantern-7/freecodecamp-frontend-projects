<div align="center">

# ❌⭕ Tic-Tac-Toe (React + Minimax AI)

[![React](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Vitest](https://img.shields.io/badge/Vitest-3.0-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)](https://vitest.dev/)
[![Testing Library](https://img.shields.io/badge/Testing_Library-React-E33332?style=for-the-badge&logo=testinglibrary&logoColor=white)](https://testing-library.com/)
[![Web Audio API](https://img.shields.io/badge/Audio-Web_Audio_API-FF6F61?style=for-the-badge)](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)
[![freeCodeCamp](https://img.shields.io/badge/freeCodeCamp-Project_2-0A0A23?style=for-the-badge&logo=freecodecamp&logoColor=white)](https://www.freecodecamp.org/)

<p align="center">
  A portfolio-grade <b>Tic-Tac-Toe</b> web application built with <b>React 19</b>, <b>Vite 6</b>, <b>CSS Design Tokens</b>, and <b>Vitest</b>—featuring an Alpha-Beta pruned <b>Minimax AI</b>, time-travel move history, synthesized Web Audio cues, and full keyboard accessibility.
</p>

[Overview](#-overview) • [Features](#-features) • [Architecture](#-architecture--ai-engine) • [Project Structure](#-project-structure) • [Keyboard Shortcuts](#-keyboard-shortcuts) • [Testing](#-testing)

</div>

---

## 📖 Overview

<p align="justify">
<strong>Tic-Tac-Toe (React + Minimax AI)</strong> is Project 2 of the <strong>freeCodeCamp Frontend Certification</strong> track. While fully satisfying the core freeCodeCamp functional and DOM contract (<code>.board</code>, 9 <code>.square</code> cells, <code>#reset</code>, and <code>.winner-message</code>), it extends the experience with a dedicated setup screen, an unbeatable <strong>Alpha-Beta pruned Minimax engine</strong>, time-travel move inspection with timeline branching, win-streak tracking, synthesized sound effects, and persistent Light/Dark theming.
</p>

---

## ✨ Features

### 🎮 Game Modes & AI Difficulty
- **2 Players (PvP):** Local pass-and-play for `X` and `O`.
- **vs Computer (PvC):** Play as `X` (first move) or `O` (second move) across three difficulty tiers:
  - **Easy:** Casual randomized/opportunistic play.
  - **Medium:** Tactical play mixing optimal responses with openings.
  - **Unbeatable:** Full **Alpha-Beta pruned Minimax** search with depth-weighted terminal scoring (`10 - depth` / `depth - 10`) and tie-breaking.

### ⏳ Move History & Time Travel
- **Snapshot Inspection:** Inspect any earlier move in the match history with grid coordinates (`R1·C1` – `R3·C3`).
- **Timeline Branching:** **Play from Move #N** branches a fresh timeline from a historical step during an active game.
- **Undo (`Z`):** Steps back through moves and automatically disables once a match concludes in a win or draw.

### ♿ freeCodeCamp Contract & Accessibility
- **DOM & Test Contract:** Preserves `.board`, 9 `.square` cells, `#reset`, and `.winner-message` (`Winner: X`, `Winner: O`, or `Winner: None`).
- **Full Keyboard Control:** Number keys `1`–`9` to place marks, `Arrow` keys to navigate the 3×3 grid, `Z` to undo, and `R` to reset.
- **Screen Reader & Motion Support:** `aria-live` status announcements, `aria-pressed` state toggles, `:focus-visible` outlines, and `@media (prefers-reduced-motion: reduce)`.

### 🎨 Theming, Audio & Persistence
- **Light & Dark Themes:** Driven by semantic CSS custom properties (`data-theme` on `<html>`), persisted in `localStorage` (`ttt-theme`) with `prefers-color-scheme` fallback.
- **Web Audio API Synthesizer (`src/utils/sound.js`):** Zero-asset synthesized audio cues for moves, wins, draws, and resets (muted by default; persisted in `ttt-sound`).
- **Persistent Scoreboard & Streaks:** Tracks `X`, `O`, `Draws` (`ttt-scores`) plus current/best win streaks (`ttt-streaks`) with a dedicated `ScoreboardModal` and one-click reset.

---

## 🏗️ Architecture & AI Engine

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ 1. APPLICATION SHELL (src/App.jsx)                                           │
│    ├─► Setup & Overview  (GameOverview: mode, difficulty, human mark)        │
│    ├─► Active Match      (Header, Scoreboard, Board, GameControls)           │
│    └─► Outcome Modal     (ScoreboardModal + localStorage scores & streaks)   │
└──────────────────────────────────────┬───────────────────────────────────────┘
                                       │
                                       ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│ 2. GAME & AI ENGINE (src/utils/gameLogic.js)                                 │
│    ├─► State Evaluation  ──► getWinnerInfo, isBoardFull, isGameOver          │
│    ├─► SVG Coordinates   ──► LINE_COORDINATES (animated winning strike line) │
│    └─► Minimax + α/β     ──► Depth-weighted scoring with branch pruning      │
└──────────────────────────────────────┬───────────────────────────────────────┘
                                       │
                                       ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│ 3. BROWSER SERVICES                                                          │
│    ├─► localStorage  ──► ttt-theme · ttt-scores · ttt-streaks · ttt-sound    │
│    └─► Web Audio API ──► Synthesized move, win, draw & reset sound cues      │
└──────────────────────────────────────────────────────────────────────────────┘
```

---

## 📂 Project Structure

```plaintext
Project 2 - Build a Tic-Tac-Toe Game/
├── docs/
│   └── Tic_Tac_Toe_Architecture_and_Blueprint.docx  # Architecture & design blueprint
├── public/
│   └── favicon.svg                                  # App favicon
├── src/
│   ├── __tests__/
│   │   ├── App.test.jsx                             # Full app flow, modes & persistence tests
│   │   ├── Board.test.jsx                           # Grid interaction, keyboard & SVG line tests
│   │   └── gameLogic.test.js                        # Win detection & Minimax AI unit tests
│   ├── components/
│   │   ├── Board.jsx                                # 3×3 grid, keyboard navigation & SVG strike line
│   │   ├── GameControls.jsx                         # Undo, Reset, move history & timeline branching
│   │   ├── GameOverview.jsx                         # Match setup & mode/difficulty selector
│   │   ├── Header.jsx                               # Branding, sound toggle & theme switcher
│   │   ├── Scoreboard.jsx                           # Live X / O / Draw score & streak counters
│   │   └── ScoreboardModal.jsx                      # End-of-round summary & rematch modal
│   ├── hooks/
│   │   └── useTheme.js                              # Theme persistence & system preference hook
│   ├── styles/
│   │   └── tokens.css                               # Semantic CSS custom properties
│   ├── test/
│   │   └── setup.js                                 # Vitest + Testing Library setup
│   ├── utils/
│   │   ├── gameLogic.js                             # Win detection, coordinates & Alpha-Beta Minimax
│   │   └── sound.js                                 # Native Web Audio API sound synthesis
│   ├── App.jsx                                      # Root state, persistence & screen orchestration
│   ├── index.css                                    # Layout styles & SVG strike-through animations
│   └── main.jsx                                     # React entry point
├── index.html                                       # HTML template
├── package.json                                     # Dependencies & npm scripts
└── vite.config.js                                   # Vite & Vitest configuration
```

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **UI Library** | React 19 (`react`, `react-dom`) |
| **Build Tooling** | Vite 6 (`@vitejs/plugin-react`) |
| **Styling & Motion** | CSS Custom Properties (`tokens.css`), CSS Grid/Flexbox, SVG strike-through animation |
| **Audio & Storage** | Native Web Audio API (`src/utils/sound.js`), `localStorage` |
| **Testing** | Vitest 3, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`, `jsdom` |

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** `v18+` (recommended `v20+`)
- **npm**

### Installation & Local Development

1. **Navigate to the project directory:**
   ```bash
   cd "Project 2 - Build a Tic-Tac-Toe Game"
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

## ⌨️ Keyboard Shortcuts

| Key | Action |
| :--- | :--- |
| `1` – `9` | Place current player's mark in square 1–9 |
| `ArrowUp` / `ArrowDown` / `ArrowLeft` / `ArrowRight` | Move focus across the 3×3 grid |
| `Z` | Undo last move (while match is active) |
| `R` | Reset the current board |

---

## 🧪 Testing

<p align="justify">
Unit and component integration tests are powered by <strong>Vitest 3</strong>, <strong>jsdom</strong>, and <strong>React Testing Library</strong>.
</p>

```bash
npm test
```

Additional test commands:
```bash
npx vitest run --coverage   # Run suite with coverage report
npx vitest                  # Run in interactive watch mode
```

| Test File | Coverage Focus |
| :--- | :--- |
| `src/__tests__/gameLogic.test.js` | Terminal state checks, winning line detection & Minimax optimality |
| `src/__tests__/Board.test.jsx` | Square interactions, keyboard navigation & winning SVG line rendering |
| `src/__tests__/App.test.jsx` | Setup flow, PvP/PvC modes, history branching, scores & theme persistence |

---

## 📜 Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server with HMR |
| `npm run build` | Bundles the app into `dist/` for production |
| `npm run preview` | Serves the production `dist/` build locally |
| `npm test` | Runs the Vitest test suite (`vitest run`) |

---

<div align="center">
  <a href="../Project%201%20-%20Build%20a%20Currency%20Converter/README.md">⬅️ Go to Project 1: Currency Converter</a> • <a href="../README.md">Return to Main Repository 🏠</a>
</div>

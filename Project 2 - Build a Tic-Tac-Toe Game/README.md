# Tic-Tac-Toe (React + Minimax AI)

A portfolio-grade Tic-Tac-Toe web application built with **React**, **Vite**, **CSS Design Tokens**, and **Vitest / React Testing Library**. It satisfies the freeCodeCamp Tic-Tac-Toe functional requirements while adding an Alpha-Beta pruned Minimax AI with multiple difficulty levels, time-travel move history with timeline branching, keyboard navigation, Web Audio API sound synthesis, and `localStorage` persistence for themes, scores, and sound settings.

---

## Features

* **Game Modes & AI Difficulty**
  * **2 Players (PvP):** Local pass-and-play for `X` and `O`.
  * **vs Computer:** Play as `X` (first move) or `O` (second move) across **Easy**, **Medium**, and **Unbeatable** (Alpha-Beta Minimax with depth-weighted scoring and tie-breaking).
* **Move History & Time Travel**
  * Inspect any earlier move snapshot in the match history.
  * **Play from Move #N** branches a new timeline from a historical step during an active game.
  * **Undo** steps back through moves (`Z` shortcut) and is automatically disabled once a match finishes in a win or draw.
* **freeCodeCamp Contract & Accessibility**
  * Preserves `.board`, 9 `.square` cells, `#reset`, and `.winner-message` (`Winner: X`, `Winner: O`, or `Winner: None`).
  * Keyboard support for **1–9** (place mark), **Arrow keys** (move focus across the 3×3 grid), **Z** (undo), and **R** (reset), plus `aria-live` status updates, `aria-pressed` toggles, `:focus-visible` outlines, and `@media (prefers-reduced-motion: reduce)`.
* **Theming, Audio & Persistence**
  * Light and Dark themes driven by semantic CSS custom properties (`data-theme` on `<html>`), initialized from `localStorage` (`ttt-theme`) with `prefers-color-scheme` fallback.
  * Synthesized Web Audio API cues for moves, wins, draws, and resets (muted by default; persisted in `ttt-sound`).
  * Persistent match scoreboard (`X`, `O`, `Draws`) stored in `ttt-scores` with one-click reset.

---

## Tech Stack

* **Frontend:** React 19, Vite
* **Styling:** CSS Custom Properties (`src/styles/tokens.css`), CSS Grid/Flexbox, SVG strike-through animation (`src/index.css`)
* **Audio:** Native Web Audio API (`src/utils/sound.js`)
* **Testing:** Vitest, `@testing-library/react`, `@testing-library/jest-dom`, `jsdom`

---

## Project Structure

```text
src/
├── __tests__/
│   ├── App.test.jsx
│   ├── Board.test.jsx
│   └── gameLogic.test.js
├── components/
│   ├── Board.jsx
│   ├── GameControls.jsx
│   ├── Header.jsx
│   └── Scoreboard.jsx
├── hooks/
│   └── useTheme.js
├── styles/
│   └── tokens.css
├── test/
│   └── setup.js
├── utils/
│   ├── gameLogic.js
│   └── sound.js
├── App.jsx
└── index.css
vite.config.js
```

---

## Getting Started

### Install Dependencies
```bash
npm install
```

### Start Development Server
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

### Run Tests
```bash
npx vitest run
```

To run tests with coverage or in watch mode:
```bash
npx vitest run --coverage
npx vitest
```

---

## Keyboard Shortcuts

| Key | Action |
| :--- | :--- |
| `1` – `9` | Place current player's mark in square 1–9 |
| `ArrowUp` / `ArrowDown` / `ArrowLeft` / `ArrowRight` | Move focus around the 3×3 grid |
| `Z` | Undo last move (when game is still active) |
| `R` | Reset the current board |
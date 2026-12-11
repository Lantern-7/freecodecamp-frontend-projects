# Project 2 — Build a Tic-Tac-Toe Game

An interactive, accessible **Tic-Tac-Toe** web application built with **React 19**, **Vite 6**, **modern CSS design tokens**, and **Vitest + React Testing Library**.

Built for the **freeCodeCamp Frontend Certification** while preserving 100% compatibility with the freeCodeCamp `Board` test contract (`.board`, 9 `.square` buttons, `#reset`, and `Winner: X` / `Winner: O` / `Winner: None` status output).

---

## ✨ Features

- **Two Game Modes:**
  - **2 Players (Local):** Classic pass-and-play mode on a shared 3×3 grid.
  - **vs Computer (AI):** Play against an AI opponent with **Easy**, **Medium**, and **Unbeatable (Minimax)** difficulty levels.
- **Winning Line Highlighting:** Automatically detects and highlights the winning 3-in-a-row combination.
- **Undo & Reset:** Step back moves during an active round or reset the board at any time.
- **Persistent Scoreboard:** Tracks Player X wins, Draws, and Player O / Computer wins in `localStorage`.
- **Keyboard Navigation:** Full arrow-key navigation across the 3×3 grid (`ArrowUp`, `ArrowDown`, `ArrowLeft`, `ArrowRight`).
- **Light & Dark Theme:** Automatic system preference detection with a manual toggle persisted to `localStorage`.

---

## 🏗️ Project Structure

```plaintext
Project 2 - Build a Tic-Tac-Toe Game/
├── public/
│   └── favicon.svg
├── src/
│   ├── __tests__/
│   │   ├── App.test.jsx
│   │   ├── Board.test.jsx
│   │   └── gameLogic.test.js
│   ├── components/
│   │   ├── Board.jsx
│   │   ├── GameControls.jsx
│   │   ├── Header.jsx
│   │   └── Scoreboard.jsx
│   ├── hooks/
│   │   └── useTheme.js
│   ├── styles/
│   │   └── tokens.css
│   ├── test/
│   │   └── setup.js
│   ├── utils/
│   │   └── gameLogic.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

---

## 🚀 Getting Started

```bash
cd "Project 2 - Build a Tic-Tac-Toe Game"
npm install
npm run dev
```

### Run Tests & Production Build

```bash
npm test
npm run build
```

<div align="center">

# ⚛️ freeCodeCamp Frontend Projects

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Vitest](https://img.shields.io/badge/Vitest-3-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)](https://vitest.dev/)
[![CSS3](https://img.shields.io/badge/CSS3-Design_Tokens-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](./LICENSE)

<p align="center">
  A collection of <b>5 responsive, accessible, and production-minded frontend applications</b> built for the <b>freeCodeCamp Frontend Certification</b> using <b>React</b>, <b>Vite</b>, <b>modern CSS</b>, and automated <b>Vitest</b> testing.
</p>

[Projects Roadmap](#-projects-roadmap) • [Repository Structure](#-repository-structure) • [Tech Stack](#-tech-stack) • [Getting Started](#-getting-started) • [License](#-license)

</div>

---

## 📌 About This Repository

This monorepo tracks my journey through the **freeCodeCamp Frontend Certification** (5-project track). Each project is built as an independent, self-contained **React + Vite** application with a focus on:

- **Clean Component Architecture:** Modular UI components, custom hooks, and separation of API/data logic.
- **Resilience & Performance:** Client-side caching, API fallbacks, and responsive layouts.
- **Accessibility & UX:** Keyboard navigation, semantic HTML, and Light/Dark theme support.
- **Automated Testing:** Unit and component tests powered by **Vitest** and **React Testing Library**.

---

## 🚀 Projects Roadmap

| # | Project | Key Highlights | Stack | Status | Link |
| :---: | :--- | :--- | :--- | :---: | :---: |
| **01** | **Currency Converter** | Live FX rates (`ETB` + 160+ currencies), 7D/30D/90D SVG trend chart, multi-currency watchlist, offline cache, Vitest tests | `React`, `Vite` | ✅ Live | [Code](./Project%201%20-%20Build%20a%20Currency%20Converter/README.md) · [Live Demo](https://fx-rate-desk.vercel.app) |
| **02** | **Tic-Tac-Toe Game** | Local 2-Player & Minimax AI (Easy/Medium/Unbeatable), winning line highlight, Undo, persistent scoreboard, Light/Dark theme, Vitest tests | `React`, `Vite` | ✅ Complete | [Code](./Project%202%20-%20Build%20a%20Tic-Tac-Toe%20Game/README.md) |
| **03** | **Project 3** *(Coming Soon)* | Planned freeCodeCamp certification project | `React`, `Vite` | Upcoming | — |
| **04** | **Project 4** *(Coming Soon)* | Planned freeCodeCamp certification project | `React`, `Vite` | Upcoming | — |
| **05** | **Project 5** *(Coming Soon)* | Planned freeCodeCamp certification project | `React`, `Vite` | Upcoming | — |

---

## 🏗️ Repository Structure

```plaintext
freecodecamp-frontend-projects/
│
├── LICENSE                                        # MIT License
├── README.md                                      # Main repository overview (this file)
│
├── Project 1 - Build a Currency Converter/        # Project 1: Currency Converter
│   ├── public/                                    # Static assets & favicon
│   ├── src/
│   │   ├── api/                                   # Exchange rate API client & fallback logic
│   │   ├── components/                            # Modular UI components
│   │   ├── data/                                  # Currency metadata
│   │   ├── hooks/                                 # Custom React hooks
│   │   ├── styles/                                # CSS design tokens
│   │   ├── test/                                  # Vitest setup
│   │   ├── utils/                                 # Formatting & helper utilities
│   │   ├── __tests__/                             # Unit & component tests
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── README.md                                  # Detailed Project 1 documentation
│
└── Project 2 - Build a Tic-Tac-Toe Game/          # Project 2: Tic-Tac-Toe Game
    ├── public/                                    # Static assets & favicon
    ├── src/
    │   ├── components/                            # Board, Header, Scoreboard, GameControls
    │   ├── hooks/                                 # Theme persistence hook
    │   ├── styles/                                # CSS design tokens
    │   ├── test/                                  # Vitest setup
    │   ├── utils/                                 # Win detection & Minimax AI engine
    │   ├── __tests__/                             # Unit & component tests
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

- **UI Library:** React 19 (JSX, Custom Hooks)
- **Build Tooling:** Vite 6
- **Styling:** Modern CSS with custom design tokens (`tokens.css`), responsive layouts, and Light/Dark theming
- **Testing:** Vitest 3, `@testing-library/react`, `@testing-library/jest-dom`, `jsdom`

---

## ⚡ Getting Started

Each project is self-contained with its own `package.json` and dependencies.

### 1. Clone the Repository
```bash
git clone https://github.com/Lantern-7/freecodecamp-frontend-projects.git
cd freecodecamp-frontend-projects
```

### 2. Run a Project Locally
```bash
# Example: Project 1 (Currency Converter)
cd "Project 1 - Build a Currency Converter"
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
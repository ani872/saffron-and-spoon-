# Saffron & Spoon — Recipe Finder

An anime-inspired **Recipe Finder** web application built with **React** and **Vite**, powered by **TheMealDB API**. Search dishes across global cuisines, filter by popular categories, save your favorite recipes locally, and follow interactive step-by-step cooking instructions.

---

## Features

- **Global Dish & Cuisine Search**: Search recipes by dish name or cuisine (`All`, `Indian`, `Italian`, `Chinese`, `Mexican`, `Japanese`, `Thai`, `American`) with automatic alias mapping (e.g., `Indian` → `India`, `American` → `United States`).
- **Dynamic Popular Categories**: Loads trending food categories directly from TheMealDB (`categories.php` & `filter.php?c=`).
- **Surprise Me (Random Recipe)**: Fetches a random recipe globally or within the currently selected cuisine.
- **Interactive Recipe Modal**:
  - Dish photo, cuisine/category badges, and ingredient/step counts
  - Ingredient thumbnails and measurements with **click-to-check-off** checklist while cooking
  - Numbered cooking instructions
  - Embedded YouTube tutorial video and original recipe source link
- **Saved Recipes & Recent Searches (`localStorage`)**: Bookmark recipes from any card or modal and access your saved collection anytime, along with quick recent search chips.
- **Chef Login & Sign Up (`localStorage`)**: Client-side account registration, login, session persistence, and logout in the navigation bar.
- **In-Memory Caching**: Caches search results, cuisine lists, categories, and recipe details to minimize duplicate API requests.
- **Anime-Inspired Aesthetic UI**: Custom anime kitchen hero artwork with live motion, floating sparkles/motes, `Outfit` + `Plus Jakarta Sans` typography, skeleton loading states, and responsive layout.

---

## Tech Stack

- **Frontend**: React (`^19.3.1`), Vite (`^8.3.6`)
- **Styling**: CSS Modules & CSS Custom Properties
- **Data Source**: [TheMealDB API](https://www.themealdb.com/api.php)
- **Persistence**: Browser `localStorage` & in-memory `Map` cache
- **Linting**: `oxlint` (`^1.90.0`)

---

## Project Structure

```text
Recipe Finder/
├── .vscode/                   # VS Code tasks, launch configs & Live Server root
├── index.html                 # App entry HTML & Google Fonts (Outfit, Plus Jakarta Sans)
├── package.json               # Dependencies & npm scripts
├── vite.config.js             # Vite config (base: './', dev port 5173, preview port 4173)
└── src/
    ├── assets/
    │   └── anime-kitchen-bg.jpg
    ├── components/
    │   ├── AuthModal.jsx / .module.css
    │   ├── Footer.jsx / .module.css
    │   ├── Modal.jsx / .module.css
    │   ├── Navbar.jsx / .module.css
    │   ├── RecipeCard.jsx / .module.css
    │   ├── RecipeGrid.jsx / .module.css
    │   ├── SearchBar.jsx / .module.css
    │   └── SkeletonCard.jsx / .module.css
    ├── api.js                 # TheMealDB API calls, area aliases & caches
    ├── storage.js             # localStorage helpers (favorites, recent searches, auth)
    ├── App.jsx / App.css      # Main application state & orchestration
    ├── index.css              # Global theme variables & base styles
    └── main.jsx               # React root mount
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended) and `npm`

### Installation & Development

1. Clone the repository:
   ```bash
   git clone <your-repository-url>
   cd "Recipe Finder"
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173/` in your browser.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite dev server on `http://localhost:5173/` |
| `npm run build` | Builds the production bundle into `dist/` |
| `npm run preview` | Serves the built `dist/` bundle locally on `http://localhost:4173/` |
| `npm run lint` | Runs `oxlint` across the project |

---

## Data & API Notes

- Recipes, ingredient images, and instructions are fetched live from **TheMealDB** (`https://www.themealdb.com/api/json/v1/1`).
- Favorites, recent searches, and chef login profiles are stored locally in the browser's `localStorage` (no backend database required).

---

## Author

**Powered by Anirban Ghosh**

&copy; 2026 Saffron &amp; Spoon. All rights reserved.

# AGENTS.md

## Purpose
Personal GitHub Pages site: a single-page "Project Hub" that links to projects, demos, and source repositories. Live at https://andrewherubin.github.io/.

## Stack
- React 19 + Vite 7 (SPA, no router)
- Plain CSS (single stylesheet), ESLint 9 flat config
- Deployed to GitHub Pages with `gh-pages`

## Key paths
- `index.html` — HTML shell; mounts `#root`, loads `/src/main.jsx`
- `src/main.jsx` — React entry point
- `src/App.jsx` — page layout (Navbar + Hero + Projects + footer)
- `src/components/` — `Navbar`, `Hero`, `Projects`, `ProjectCard`
- `src/App.css` — all styling (theme via CSS custom properties in `:root`)
- `public/favicon.svg` — favicon
- `vite.config.js` — build config; `base: '/'` (user.github.io root)

## Commands
```bash
npm install     # install dependencies
npm run dev     # dev server (hot reload)
npm run build   # production build → dist/
npm run preview # preview the production build
npm run lint    # eslint .
npm run deploy  # gh-pages -d dist (publish to GitHub Pages)
```

## Rules
- Keep `base: '/'` in `vite.config.js`; the site is served from the user.github.io root.
- Do not edit generated files (`dist/`, `package-lock.json`) by hand.
- Use `npm` (no yarn/pnpm).
- Project cards are data, not components — see the `add-project` skill to add or change them.

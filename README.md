# maateorg.github.io

Personal portfolio of **Mateo Rama García**, Mathematics & Software Engineering student at the University of Oviedo working on data analysis and AI.

Built with [Astro](https://astro.build), TypeScript and Tailwind CSS. Available in English (`/`) and Spanish (`/es/`), with light and dark themes and an animated neural network drawn on a canvas.

## Run locally

Requires Node.js 22.23 or later.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # type-check and build to dist/
npm run preview   # serve the built site
```

## Project structure

```
src/
  data/content.ts         all text, in English and Spanish
  components/             page sections (Hero, About, Projects, ...)
  scripts/neural-net.ts   hero animation
  scripts/ui.ts           theme toggle, scroll effects
  lib/github.ts           lists public repositories at build time
  pages/                  / (English) and /es/ (Spanish)
public/                   favicon, cv.pdf
```

To edit text, change `src/data/content.ts`. Text wrapped in `[[double brackets]]` is a placeholder and shows highlighted on the page.

## Deploy

`.github/workflows/deploy.yml` builds and publishes to GitHub Pages. It runs manually from the Actions tab; uncomment the `push` trigger to publish on every push to `main`.

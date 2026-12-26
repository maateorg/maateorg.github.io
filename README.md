# maateorg.github.io

Personal portfolio of **Mateo Rama García**, Mathematics & Software Engineering student at the University of Oviedo working on data analysis and AI.

Built with [Astro](https://astro.build), TypeScript and Tailwind CSS. Available in English (`/`) and Spanish (`/es/`), with light and dark themes and an animated neural network drawn on a canvas.

- Project cards open a dialog with the full story and, for some projects, a video tour.
- Switching language keeps your reading position.
- The public repositories are listed automatically at build time.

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
  data/content/           all text: es.ts, en.ts, shared profile.ts and types.ts
  components/             page sections (Hero, About, Projects, ...)
  layouts/Base.astro      HTML head shared by both languages
  scripts/neural-net.ts   hero animation
  scripts/ui.ts           theme toggle, scroll effects, dialogs, language switch
  lib/github.ts           lists public repositories at build time
  lib/rich.ts             highlights [[placeholders]] in the text
  pages/                  / (English) and /es/ (Spanish)
public/                   favicon, social image, cv.pdf, cv-es.pdf
  media/                  project videos and their poster images
```

## Editing content

- Edit both `src/data/content/es.ts` and `en.ts`; `types.ts` makes the build fail if one is missing a field.
- To add a video to a project, put the MP4 and a JPG poster in `public/media/` and set the project's `video` field (`src`, `poster`, `caption`). The playback speed is set in `src/scripts/ui.ts`.
- `cv.pdf` and `cv-es.pdf` are built from LaTeX sources kept outside this repository; replace the files in `public/` to update them.
- Text wrapped in `[[double brackets]]` is a placeholder and shows highlighted on the page.

## Deploy

`.github/workflows/deploy.yml` builds and publishes to GitHub Pages on every push to `main`. It can also be run manually from the Actions tab.

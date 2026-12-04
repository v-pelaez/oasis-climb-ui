# OasisClimb — Frontend Web Application

Responsive single-page application designed for **OasisClimb**, a fictional climbing community brand built as a comprehensive frontend showcase.


Live Demo: **[v-pelaez.github.io/oasis-climb-ui](https://v-pelaez.github.io/oasis-climb-ui/)**

![OasisClimb — Desktop Preview](./docs/preview.png)

## Overview

A modular **Vue 3 + TypeScript** SPA with component-based architecture, client-side routing, bilingual content (Spanish and English), tests and CI, keeping a cohesive visual identity.

The story behind it (problem, decisions, measured before and after) is in the **[case study](./docs/case-study.md)**; the numbers and the method to repeat them are in [`docs/metrics-baseline.md`](./docs/metrics-baseline.md).

## Key Features

- **SPA architecture & routing:** Multi-view client-side navigation structured with Vue Router 4.
- **Rich media integration:** Hero of chained videos (each plays to its end, then the next fades in; progress bar from the video's own time, pause button, only the active and next video are loaded) and an embedded video section.
- **Interactive UI & forms:** Client-side form validation, tooltips, tabs and dialogs built on accessible Reka UI primitives.
- **Search:** client-side search over news, rankings and sections in the active language (accent and case insensitive); picking a result opens its tab, scrolls to it and highlights it.
- **Data presentation:** Ranking tables (difficulty and speed tabs) backed by static mock datasets.
- **Custom visual effects:** Canvas animated background (`devicePixelRatio`-aware, static with `prefers-reduced-motion`) and animated SVG elements combined with custom Sass styling.

## Tech Stack

- **Framework & Build:** Vue 3 (`^3.5.26`) · Vue Router 4 (`^4.6.4`) · Vite 7 (`^7.3.1`)
- **Language & Type Checking:** TypeScript (`~5.9.3`) · `vue-tsc`
- **UI & Styling:** Sass design tokens and own layout components · Reka UI (accessible primitives) · self-hosted Outfit and LemonMilk fonts
- **i18n:** vue-i18n 11 (Composition API), Spanish and English
- **Media:** WebM (VP9) videos and WebP images, re-encoded with the scripts in `scripts/`
- **Code Quality:** ESLint 9 · Prettier 3 · Vitest (`@vue/test-utils`, jsdom) · GitHub Actions CI

## Internationalisation

The site is in Spanish and English (`vue-i18n`, `legacy: false`, set up in `src/i18n.ts`).

- **Messages:** `src/locales/es.json` and `src/locales/en.json`, with the same keys (a test checks it). Every visible text, `alt`, `aria-label`, placeholder, popover and validation message lives there; `src/data/*.ts` keeps only keys, media and values (climber names are not translated).
- **Initial language** (`src/composables/useLocale.ts`): the saved choice (`localStorage['oasis-climb:locale']`), else the first browser language that is `es` or `en`, else English. Changing it saves the choice and updates `<html lang>`, the title and the meta description.
- **Language button** (`LanguageToggle`): names the other language in that language («English» / «Español»); below 400 px only a globe and the code.
- **Formatting:** news dates (`Intl.RelativeTimeFormat`), countries (`Intl.DisplayNames`) and ranking points (`Intl.NumberFormat`) follow the active language. Ranking flags are inline SVG (`CountryFlag`), since Chrome/Edge on Windows do not draw emoji flags.

## Local Development

### Prerequisites

- Node.js `^22.12.0` or `>=24` (Node LTS recommended; Vitest needs it). `package.json` `engines` says the same.
- npm

### Setup

```bash
git clone https://github.com/v-pelaez/oasis-climb-ui.git
cd oasis-climb-ui
npm ci
```

### Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the Vite development server with HMR |
| `npm run type-check` | Run TypeScript static analysis with `vue-tsc` |
| `npm run build` | Type-check and build the application for production |
| `npm run preview` | Locally preview the production build |
| `npm run lint` | Lint and auto-fix files with ESLint |
| `npm run lint:check` | Lint without fixing; fails on any warning (used in CI) |
| `npm run test` | Run the Vitest suite once (`npx vitest run <path>` for a subset) |
| `npm run format` | Format source files in `src/` with Prettier |

## Credits

The site's photographs are stock images, credited here and in the footer ("Photos: Freepik, Pixabay").

| Image (`src/assets`) | Source | Licence |
| :--- | :--- | :--- |
| `rappel.webp` | Image by [Freepik](https://www.freepik.com) (original file name `hombre-fuerte-escalada-en-una-montana-con-equipo-de-seguridad.jpg`, EXIF copyright "Freepik Company S.L.") | [Freepik free licence](https://www.freepik.com/legal/terms-of-use): free use with attribution |
| `snowmountain.webp` | [Pixabay](https://pixabay.com) (original `mountain-8488489_1280.jpg`) | [Pixabay Content Licence](https://pixabay.com/service/license-summary/): attribution not required, given anyway |
| `thumbnails/climbing-2609319.webp` | [Pixabay](https://pixabay.com) (image 2609319) | Pixabay Content Licence |
| `thumbnails/free-climbing-4196577.webp` | [Pixabay](https://pixabay.com) (image 4196577) | Pixabay Content Licence |
| `thumbnails/mountain-climbing-1840220.webp` | [Pixabay](https://pixabay.com) (image 1840220) | Pixabay Content Licence |
| `thumbnails/mountaineer-396533.webp` | [Pixabay](https://pixabay.com) (image 396533) | Pixabay Content Licence |
| `thumbnails/snow-8033482.webp` | [Pixabay](https://pixabay.com) (image 8033482) | Pixabay Content Licence |

The images were re-encoded to WebP and resized (see `scripts/optimize-images.mjs`). Sources were identified from the file names and metadata of the original files in the git history; `videoposter.webp` and the videos have no recorded stock source.

## License

This project is licensed under the [MIT License](./LICENSE).

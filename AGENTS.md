# Repository Guidelines

## Project Overview

Personal site for Sunse666: a static, three-column Astro 6 site in the Firefly style, deployed to GitHub Pages at `sunse666.github.io`. Chinese is served at `/`, English under `/en/`. No frontend framework; interactive behavior is plain scripts.

## Commands

- `npm run dev` — local dev server at `http://localhost:4321`
- `npm run build` — static build into `dist/`
- `npm run preview` — preview the build
- `npm run check` — `astro check` diagnostics
- `npm run lint:comments` — check comment language and block length
- `npm test` — Vitest unit tests (`tests/**/*.test.ts`)
- `npm run test:e2e` — build and run Playwright browser tests (`tests/e2e/`); install Chromium once with `npx playwright install chromium`

Run `npm run lint:comments`, `npm run check`, `npm test` and `npm run test:e2e` before pushing; CI runs the first three before building and deploying.

## Commit Rules

- **Every new feature gets its own commit** when the work is done — do not batch several features into one commit.
- Use Conventional Commits with a type prefix: `feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `build:`, `test:`, `ci:`.
- Write commit messages, code and comments in **English**.
- One concern per commit; avoid mixing unrelated formatting or refactor churn.

## Push Rules

- **Never push.** Leave every commit local; the maintainer reviews the commits and pushes manually.
- Do not run `git push` or publish the repository from any tool or script.

## Documentation Rules

- All documentation is written in **English**, including `README.md`, `AGENTS.md`, inline docs and code comments.
- Keep `README.md` in sync with behavior changes; update it in the same commit as the feature.

## Comment Rules

- All comments are in **English**.
- A continuous comment block must be **at most 2 lines**.
- Comments describe **only the current module's purpose or behavior** — no history, changelog notes, TODOs about other modules, or speculation.
- `npm run lint:comments` enforces the English and two-line rules; run it before pushing.

## Internationalization

- Chinese lives at `/`, English at `/en/`.
- Every UI string must exist in both tables in `src/i18n/ui.ts`; a missing key falls back to the key name.
- Page bodies live in `src/views/*.astro`; route files under `src/pages/` only pass `lang`. `src/pages/en/` mirrors the Chinese route tree.
- Project markdown bodies are not translated; `titleEn` and `summaryEn` frontmatter provide English fallbacks. English blog posts live in `src/content/blog/en/`.

## Content and Theme

- Project frontmatter is validated by `src/content.config.ts`: `title`, `summary`, `lang`, `category`, `updated` are required; `repo`, `demo`, `embed` must be valid URLs; `featured` and `order` have defaults.
- Covers are 600×600 images under `public/covers/` shown in a 1:1 frame; project lists shuffle them per visit, blog covers stay fixed, and a missing cover falls back to the gradient.
- Every color is `oklch(... var(--hue))`; `DEFAULT_HUE` in `src/consts.ts` is the single source for the default hue.
- Theme choices live in localStorage; light is the default.
- Banner images come from `SITE.bannerImages`, picked client-side at random per visit; an empty array falls back to the hue gradient.
- Self-hosted fonts live in `public/fonts/`, mapped by `--font-banner-title`, `--font-banner-subtitle`, `--font-code` in `global.css`.

## Dependency Constraints

- Astro is pinned to 6.x; Astro 7 requires Node >= 22.23.4 while local Node is older.
- Keep the `overrides` block in `package.json`: `vite` pinned to `^7` and `@napi-rs/wasm-runtime`'s `@emnapi/*` pins fix `astro check` failures.

## Testing and Verification

- Unit tests cover pure helpers in `tests/*.test.ts` (dates, reading time, i18n helpers, shuffle, markdown flattening).
- Browser tests in `tests/e2e/` run Playwright against the built preview and cover layout, cover shuffling, responsive widgets, search, timeline links and theme persistence.
- For content, rendering or UI changes, run `npm run check`, `npm test` and `npm run test:e2e`.

## Licensing

- Site code and content are released under the MIT License (see `LICENSE`); linked project repositories keep their own licences.

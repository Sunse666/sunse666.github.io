# Sunse666 personal site

A three-column project showcase in the Firefly style. Static Astro site deployed to `sunse666.github.io`.
Chinese is served at the root, English under `/en/`.

## Development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
npm run preview  # preview the build
npm run check    # astro check + typescript
npm run lint:comments  # English comments, max two lines
npm test         # vitest unit tests
npm run test:e2e # build and run Playwright browser tests
```

Unit tests cover the pure helpers (date formatting, reading time, i18n lookups, shuffle, markdown
flattening). Browser tests under `tests/e2e/` use Playwright to cover cover shuffling, responsive
widgets and covers, search, the timeline link and theme persistence; run `npx playwright install
chromium` once before `npm run test:e2e`. The deploy workflow runs `npm run lint:comments`,
`npm run check`, `npm test` and `npm run test:e2e` before building.

## Internationalization

The site is bilingual. Chinese lives at `/`, English at `/en/`.

- `src/i18n/ui.ts` holds every UI string for both locales plus the locale list.
- `src/i18n/utils.ts` exposes `useTranslations` and `localePath`.
- `src/views/*.astro` are locale-agnostic page bodies; each route file in `src/pages` only picks a `lang`.
- `src/pages/en/` mirrors the Chinese route tree one level down.

Adding a string means adding the key to both tables in `ui.ts`; missing keys fall back to the key name.

**Article bodies are not translated.** Project markdown under `src/content/projects/` keeps its Chinese
body, but each file carries `summaryEn` (and optionally `titleEn`) so lists, cards and metadata read in
English on `/en/`. `titleEn` is only needed when the project name itself is translated. Category names get
an English label from the `CATEGORY_KEY` map in `src/utils/facets.ts`.

### Adding an English post

Put the file under `src/content/blog/en/`. The first path segment selects the locale and is stripped
from the URL, so `en/hello.md` is served at `/en/blog/hello/`.

## Structure

```
src/
├─ consts.ts                    site metadata, socials, announcement
├─ content.config.ts            content collection schemas
├─ i18n/
│  ├─ ui.ts                     locale list and every UI string
│  ├─ utils.ts                  translation and path helpers
│  └─ content.ts                locale aware content queries
├─ data/timeline.ts             hand-maintained activity feed
├─ views/                       shared page bodies, one per route
├─ components/                  navbar, banner, sidebar cards, search, theme panel
├─ layouts/BaseLayout.astro     three-column shell
├─ pages/                       zh routes at the root, en routes under /en
├─ content/projects/            one markdown file per project
├─ content/blog/                blog posts
├─ utils/                       facet aggregation and reading time
└─ styles/global.css            design tokens
```

## Theme

Colors follow Firefly's **oklch hue-driven** scheme: every color is
`oklch(lightness chroma var(--hue))`, so changing one `--hue` value restyles the whole site.

Click the gear icon in the top right to open the appearance panel:

- Light / dark / auto switch (auto follows the OS colour scheme)
- 0–360 hue slider with live preview
- Six presets (forest green / teal / sky blue / violet / rose / amber)
- Wallpaper mode switch between the `banner` header and a `fullscreen` fixed wallpaper
- Text size stepper (14–20px) that scales article prose via the `--reading-size` variable
- Reset to defaults button that clears the stored mode, hue, wallpaper and text size

Choices are stored in localStorage. Light is the default; auto mode follows the OS setting.

**To change the default hue**: edit `DEFAULT_HUE` in `src/consts.ts`. It is applied to `<html>` inline as
`--hue`, and the theme panel, `theme-color` meta and inline pre-paint script all read from it.

| Token | Light | Dark |
|---|---|---|
| `--bg` | `oklch(.95 .01)` | `oklch(.16 .014)` |
| `--card` | `#fff` | `oklch(.23 .015)` |
| `--primary` | `oklch(.7 .14)` | `oklch(.75 .14)` |
| `--fg` | `rgba(0,0,0,.75)` | `rgba(255,255,255,.75)` |
| `--fg-bright` | `#171717` | `#f5f5f5` |
| `--fg-label` | `#404040` | `#d4d4d4` |
| `--fg-soft` | `rgba(64,64,64,.75)` | `rgba(212,212,212,.75)` |

## Avatar and banner

- Avatar: replace `public/avatar.png` (square, 400×400 or larger recommended)
- Banner: picks one image from `SITE.bannerImages` at random on each visit. Two 1600×680
  images (21:9) live under `public/banners/`. Add or replace entries in the
  array in `src/consts.ts`; an empty array falls back to the hue-driven CSS gradient. The
  banner crops with `object-fit: cover`, so use a wide ratio around 21:9 and keep the
  subject out of the bottom third, which fades into the page background.
- Covers: project and blog cards read `cover` from frontmatter. Images live under
  `public/covers/`; a card without one keeps the hue-driven gradient. The cover box is a 1:1
  square (`aspect-ratio: 1 / 1`) and the image is cropped from the center (`object-fit: cover`
  + `object-position: center`). The cards ship 600×600 square crops, so they display without
  extra clipping. On project lists the cover images are shuffled across the cards on every
  visit, so each card pairs with a random cover; blog post covers stay fixed and the
  frontmatter mapping is kept without JavaScript.
- Navbar: fixed at the top and slides away once scrolling down past the banner; it returns on
  scroll up, near the top of the page, or when focused by keyboard.

## Adding a project

Create a markdown file in `src/content/projects/`; the filename becomes the URL and the same file
feeds both locales.

```markdown
---
title: Quera
summary: One line describing what it is; used by lists and cards
titleEn: Quera                        # optional; only when the name itself is translated
summaryEn: One line in English        # optional; falls back to summary
lang: C# / .NET 8 WPF
category: Windows 桌面        # raw category; new ones appear in the filter bar
repo: https://github.com/Sunse666/Quera
demo: https://example.com     # optional
embed: https://example.com    # optional; renders an iframe on the detail page
featured: true                # true pins it to the home page
cover: /covers/quera.webp     # optional; falls back to the hue gradient
order: 1
updated: 2026-06-09
---
```

## Search

`/search-index.json` is generated at build time and contains entries for both locales; the client
filters by the current page language and scores by title, summary and keywords. Project and post
markdown bodies are flattened to plain text and added to the keywords, so body-only terms are found.
Open it with `Ctrl+K` (`⌘K` on Mac), the `/` key outside form fields, or the search button in the
navbar. Queries that lead to a clicked result are kept in `localStorage` (`search-recent`, up to
five) and offered when the dialog opens again; the history can be cleared from the same panel.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`. On first setup choose
**Settings → Pages → Source → GitHub Actions**.

Feeds: `/rss.xml` for Chinese, `/en/rss.xml` for English. Every page carries `hreflang` alternates,
and the sitemap repeats them as `xhtml:link` entries via the `i18n` option in `astro.config.mjs`
(`zh` at the root as the default locale, `en` under `/en/`).

### Type checking

`npm run check` needs `@astrojs/check` and `typescript`, both already in devDependencies.
The `overrides` block in `package.json` has two pins:

- `vite`: Astro 6 depends on Vite 7, but a transitive optional peer pulls Vite 8. Pinning to
  `^7` keeps the tree on one Vite and silences Astro's startup warning.
- `@napi-rs/wasm-runtime`: the wasm module behind `@astrojs/astro2tsx` needs `@emnapi/runtime` 2.x,
  but sharp pulls 1.x. Without the pin, `astro check` fails with `convertToTsx is not a function`.

Requires Node >= 22.12.0 (`engines.node` in `package.json`); local Node is 22.20.0 and Astro 7
would need >= 22.23.4.

## Fonts

The site self-hosts three latin woff2 sets under `public/fonts/` (downloaded from the
`@fontsource` packages):

- **Zen Maru Gothic** (banner title) — 400 and 700
- **Inter** (banner subtitle) — 400, 500, 600 and 700
- **JetBrains Mono** (inline code and code blocks) — 400 and 700

The mapping lives in `global.css` as `--font-banner-title`, `--font-banner-subtitle` and
`--font-code`. The body font stack is the system UI stack, matching the Firefly demo.
All three families are licensed under the SIL Open Font License 1.1; the license texts
sit next to the font files as `Inter-OFL.txt`, `JetBrainsMono-OFL.txt` and `ZenMaruGothic-OFL.txt`.

## Markdown

- Blockquotes with GitHub-style alert markers (`[!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]`,
  `[!CAUTION]`) render as callouts via `rehype-callouts`; the github theme CSS is imported by the
  blog post and project detail views.
- Code fences support Shiki line notations (`[!code highlight]`, `[!code ++]`, `[!code --]`,
  `[!code focus]`, `[!code error]`, `[!code warning]`) and `js {2,4}` meta line highlighting via
  `@shikijs/transformers` in `astro.config.mjs`.
- Fences between `::: code-group labels=[npm, pnpm]` and `:::` marker paragraphs render as tabbed
  panels (`src/plugins/rehype-code-group.mjs` + `CodeGroup.astro`); tabs switch on click or arrow
  keys, and missing labels fall back to the fence language.
- A paragraph containing only an image with `alt` text becomes a `<figure>` with a caption
  (`src/plugins/rehype-figure.mjs`); images without `alt` stay plain `<img>`.
- External links in prose open in a new tab (`target="_blank" rel="noopener noreferrer"`) and get
  an `external-link` arrow marker; links to the site's own host are left unchanged.
- ` ```mermaid ` fences render at build time into static SVG diagrams (`remark-mermaid.mjs` +
  `rehype-mermaid.mjs`, powered by `@mermanjs/node`). Each diagram ships light and dark SVGs and
  CSS shows the one matching the theme; invalid syntax falls back to an inline error block.
- Inline single-dollar and block double-dollar math render at build time with KaTeX (`remark-math`
  and `rehype-katex` in `astro.config.mjs`); the KaTeX stylesheet is imported by the blog post and
  project detail views only.
- Images inside article and project prose open in a full-screen lightbox (`Lightbox.astro`);
  multiple unlinked images in one article become a gallery with arrow-key navigation, captions
  from `alt` text, and `Escape` or backdrop click to close. Images wrapped in a link keep the
  link behavior.
- Prose images get `loading="lazy"` and `decoding="async"` from `rehype-images.mjs`; `ImageFade.astro`
  fades images in after load, and project card covers carry a tiny blurred webp placeholder built
  from the original file by `imagePlaceholder` in `src/utils/lqip.ts`.
- A post with `updatedDate` shows an extra date chip; once the last update is older than 180 days
  the page adds a stale-content notice above the body (`isStale` in `src/utils/readingTime.ts`).
- Article and project detail pages show a 3px reading progress bar fixed to the top of the viewport
  (`ReadingProgress.astro`); it scales with the page scroll and drops its transition under reduced
  motion.
- Floating controls on article pages share one bottom-right dock in `BaseLayout.astro`: the
  reading toggle, floating TOC and back-to-top button stack vertically with a fixed gap so they
  never overlap. Older/newer post and adjacent project pager links sit below the article card.
- Blog posts and project detail pages emit schema.org JSON-LD (`src/utils/structured-data.ts` +
  `JsonLd.astro`): a `BlogPosting` or `SoftwareSourceCode` node plus a `BreadcrumbList`, rendered
  into `<head>` as one `@graph`.
- Add `password` (plus optional `passwordHint`) to a post's frontmatter to encrypt its body at
  build time (`src/utils/crypto.ts` + `EncryptedPost.astro`). The page ships the HTML as
  AES-256-GCM ciphertext only; the browser unlocks it with Web Crypto and caches the password in
  `sessionStorage` for the tab. Locked posts get a lock chip in lists, keep their TOC hidden and
  leave their body out of site search.

## License

Site code and content (project write-ups, blog posts and other prose) are released under the
[MIT License](LICENSE). Project repositories linked from the cards keep their own licences.

## Notes

- Astro is pinned to 6.x (local Node is 22.20.0; Astro 7 requires >= 22.23.4)
- Article and project detail pages show an immersive reading toggle (`ReadingToggle.astro`):
  it hides the navbar, banner, sidebars and floating TOC, narrows the grid to a centered 54rem
  column, scrolls to the top, and restores the previous scroll position on exit or `Escape`.
- Page navigation uses native cross-document view transitions (`@view-transition { navigation: auto }`
  in `global.css`) for a short 0.18s crossfade, skipped when reduced motion is requested.
- Blog tags and project categories have dedicated archive pages: `/tags/` and `/tags/<slug>/` for
  posts, `/categories/` and `/categories/<slug>/` for projects, mirrored under `/en/`. Sidebar cards,
  blog tag pills and post tag chips link to these pages instead of query filters (`facetSlug`,
  `tagHref` and `categoryHref` in `src/utils/facets.ts`).
- `public/manifest.webmanifest` exposes the site as an installable web app; icons live in
  `public/icons/` (192, 512, maskable 512 and a 180px apple-touch-icon, rendered from
  `favicon.svg`). `BaseLayout.astro` links the manifest and touch icon on every page.
- Feeds: `/rss.xml` and `/atom.xml` (plus `/en/` variants) list the localized posts;
  `BaseLayout.astro` advertises both through `<link rel="alternate">`. Atom output is built by
  `atomFeed` in `src/utils/feed.ts`. `/llms.txt` is a plain-text index of projects, posts and feeds
  for LLM crawlers.
- Project cards use `cover` image when present; otherwise the colored block is a CSS gradient.
  Desktop cards shuffle the cover images across the card list on every visit (1:1 frame)
- Responsive: sidebars are fluid (`clamp(13.5rem, 18vw, 17.5rem)`) so the center column keeps a
  Firefly-like ~20/60/20 split on laptop widths; below 1280px the right-column widgets move under
  the main column; below 768px the layout is single column (main, widgets, then profile and
  sidebar cards)

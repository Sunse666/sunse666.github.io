# Sunse666 personal site

A three-column project showcase in the Firefly style. Static Astro site deployed to `sunse666.github.io`.

## Development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
npm run preview  # preview the build
```

## Features

**Navigation**: Home / Projects / Blog / Archive / About, plus search (`Ctrl+K`), GitHub, RSS and a light/dark switch in the top right.

**Left column**: profile card (counts + socials), dismissible announcement, music player, category card, tag cloud (collapses past 12).

**Right column**: latest activity timeline, site stats, site info, calendar (month paging, marks days with content).

**Content**: large project cards (date / category / summary / tags / gradient block), category filter bar, `?q=` keyword filtering, archive page (all tags + top 10 bar chart + yearly timeline), previous/next links on detail pages, back to top.

**Detail pages**: projects with an `embed` URL render an iframe demo with a mock window bar and an "open in new tab" escape hatch.

### Layout notes

The side columns are **not sticky**. When the cards are taller than the viewport, `position: sticky`
pins the lower half off screen and looks truncated, so each column scrolls with the page.
Below 860px the layout collapses to a single column.

## Structure

```
src/
├─ consts.ts                    site metadata, nav, socials, announcement, music
├─ content.config.ts            content collection schemas
├─ components/
│  ├─ Navbar.astro              glass navigation bar with search trigger
│  ├─ Banner.astro              header banner (gradient or custom image)
│  ├─ ProfileCard.astro         left: avatar card
│  ├─ Announcement.astro        left: dismissible notice
│  ├─ MusicPlayer.astro         left: audio player
│  ├─ CategoryCard.astro        left: category list
│  ├─ TagCloud.astro            left: tag cloud
│  ├─ Timeline.astro            right: latest activity
│  ├─ SiteStats.astro           right: site statistics
│  ├─ SiteInfo.astro            right: build metadata
│  ├─ Calendar.astro            right: month calendar
│  ├─ CategoryBar.astro         category filter bar
│  ├─ PostCard.astro            large card (text left, gradient right)
│  ├─ Search.astro              Cmd/Ctrl+K search overlay
│  ├─ ThemePanel.astro          appearance panel
│  ├─ BackToTop.astro           scroll-to-top button
│  └─ Icon.astro                inline SVG icon set
├─ layouts/BaseLayout.astro     three-column shell
├─ pages/                       home, projects, blog, archive, about, 404, rss, search index
├─ content/projects/            one markdown file per project
├─ content/blog/                blog posts
├─ utils/                       shared facet and reading-time helpers
└─ styles/global.css            design tokens
```

## Theme

Colors follow Firefly's **oklch hue-driven** scheme: every color is
`oklch(lightness chroma var(--hue))`, so changing one `--hue` value restyles the whole site.

Click the gear icon in the top right to open the appearance panel:

- Light / dark switch
- 0–360 hue slider with live preview
- Six presets (forest green / teal / sky blue / violet / rose / amber)

Choices are stored in localStorage. Light is the default; the site does not follow the OS setting.

**To change the default hue**: edit `:root { --hue: 165; }` in `src/styles/global.css`.

**Lightness baselines** (values taken from Firefly):

| Token | Light | Dark |
|---|---|---|
| `--bg` | `oklch(.95 .01)` | `oklch(.16 .014)` |
| `--card` | `#fff` | `oklch(.23 .015)` |
| `--primary` | `oklch(.7 .14)` | `oklch(.75 .14)` |
| `--fg` | `oklch(.28 .02)` | `oklch(.92 .01)` |

## Avatar and banner

- Avatar: replace `public/avatar.png` (square, 400×400 or larger recommended)
- Banner: defaults to a **hue-driven CSS gradient**, no image required. To use your own,
  drop the file into `public/` and set `SITE.bannerImage = "/banner.jpg"` in `src/consts.ts`

## Adding a project

Create a markdown file in `src/content/projects/`; the filename becomes the URL:

```markdown
---
title: Quera
summary: One line describing what it is; used by lists and cards
lang: C# / .NET 8 WPF
category: Windows desktop      # free-form; new categories appear in the filter bar
repo: https://github.com/Sunse666/Quera
demo: https://example.com      # optional
embed: https://example.com     # optional; renders an iframe on the detail page
featured: true                 # true pins it to the home page
order: 1
updated: 2026-06-09
---
```

## Statistics

The sidebar "site stats" card is built from the `stats` array in `src/pages/index.astro`
using real data: project count, category count, stack count, featured count, open-source count
and days since launch. Uptime is derived from `SITE.since` in `src/consts.ts`.

The activity timeline is a hand-written `timeline` array in `index.astro` — **it needs manual upkeep**,
because a static site cannot aggregate GitHub activity on its own.

## Search

`/search-index.json` is generated at build time and scored client side by title, summary and keywords.
Open it with `Ctrl+K` (`⌘K` on Mac) or the search button in the navbar.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`. On first setup choose
**Settings → Pages → Source → GitHub Actions**.

### Bundle size

About 846 KB. Mostly 21 HTML files (676 KB total), 31 KB of CSS, a 71 KB avatar,
21 KB of audio and a 38 KB OG image.

The audio was converted from WAV (388 KB) to MP3 (21 KB), and the avatar was resized from
400px to 200px (200 KB → 71 KB).

### Launch checklist

The domain already points at `https://sunse666.github.io` in all three places that matter:
`site` in `astro.config.mjs`, `SITE.url` in `src/consts.ts`, and the sitemap URL in `public/robots.txt`.
Change them together if the domain moves, or canonical URLs, RSS and the sitemap will drift.

The email entry in `SOCIALS` is commented out; uncomment it and fill in a real address when you want it public.

### Type checking

`npm run check` needs `@astrojs/check` and `typescript`, both already in devDependencies.
The `overrides` block in `package.json` is required: the wasm module behind `@astrojs/astro2tsx`
needs `@emnapi/runtime` 2.x, but sharp pulls 1.x. Without the pin, `astro check` fails with
`convertToTsx is not a function`.

## Notes

- Astro is pinned to 6.x (local Node is 22.20.0; Astro 7 requires >= 22.23.4)
- The colored block on each card is a CSS gradient, not an image. To use a project screenshot,
  change `.cover` in `src/components/PostCard.astro` and put the image in `src/assets/`
- Responsive: the right column collapses below 1200px, single column below 860px

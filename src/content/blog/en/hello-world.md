---
title: "Rebuilding this site: Astro 6 in the Firefly style"
description: Turning the project site into a three-column bilingual static site — why Astro, how one hue drives the palette, and what comes next.
pubDate: 2026-12-20
tags: ["Astro", "site"]
draft: false
---

This is the first post after the rebuild. The site is a fully static Astro 6 build hosted on GitHub Pages, with Chinese at the root and English under `/en/`.

## Why Astro

Every page is rendered to HTML at build time, and only interactions like the theme panel, search and code copy ship a little vanilla JavaScript. There is no frontend framework runtime and no separate API service.

## One hue drives the whole palette

Every colour is written as `oklch(lightness chroma var(--hue))`. Changing a single `--hue` updates the navbar, cards, borders and accents together; the hue slider and six presets in the appearance panel change that same value.

```css
:root {
  --hue: 165;
}
.card {
  background: oklch(0.23 0.015 var(--hue));
}
```

## What is next

Article and project pages already have a table of contents, copyable code blocks and hover anchors on headings. Next up is closing the remaining interaction gaps against Firefly and adding new projects as they ship.

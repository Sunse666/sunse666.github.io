---
title: Post title
description: One-line summary shown in lists and the meta description.
pubDate: 2026-01-01
# updatedDate: 2026-01-02
tags: ["topic"]
# cover: /covers/example.webp
# password: secret
# passwordHint: Shown on the lock screen.
draft: true
---

Write the English body in Markdown here.

## Section heading

Body paragraph.

```js
// Code blocks are highlighted automatically.
console.log("hello");
```

Group related fences into tabs with `::: code-group labels=[npm, pnpm]` markers (keep a blank line
around each fence):

::: code-group labels=[npm, pnpm]

```bash
npm install
```

```bash
pnpm add
```

:::

Inline math uses single dollars, like $E = mc^2$, and display math uses double dollars:

$$
\int_0^1 x^2 \, dx = \frac{1}{3}
$$

> [!NOTE]
> Callouts use GitHub alert markers: `[!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]`, `[!CAUTION]`.

Mermaid code fences render as diagrams at build time:

```mermaid
flowchart LR
  A[Write] --> B[Build] --> C[Publish]
```

This file lives under `src/content/blog/en/`; the leading `en/` is stripped from the URL,
so `en/hello.md` is served at `/en/blog/hello/`.

---
title: Mix
summary: A Chromium-based browser built on Tauri 2 and WebView2, with tab groups, a command palette and a theme system.
lang: Rust / TypeScript
category: Windows Desktop
repo: https://github.com/Sunse666/MixByWebview2
order: 8
updated: 2026-12-01
---

It uses the system WebView2 as the rendering core, which avoids bundling an entire Chromium,
while filling in everything a browser should have.

## Browsing

Multiple tabs and windows, private mode; tab groups (`Ctrl+Shift+G`), pinned tabs, reopen closed
tabs (`Ctrl+Shift+T`); tab search (`Ctrl+Shift+A`) and hover previews; background tabs are
suspended to save memory unless their domain is allowlisted; a sidebar holds bookmarks, downloads and
history; session restore, fullscreen and find in page.

## Data

History and bookmarks are plain local JSON files you can read and edit directly. Downloads, site
permissions and per-site zoom are tracked independently.

## Extensions and scripts

Drop unpacked extension folders into `crx/` and user scripts into `javascript/`. The extensions page
shows WebView2's real loading state, which is more honest than most wrapper browsers.

## Personalization

Nine color presets combined with corner radius and font size, previewed live and importable or
exportable. In-page translation replaces the body text in place from the translate glyph in the
toolbar, and a second click restores it. The interface is bilingual.

It can register itself as the default browser, and supports configuration backup and restore.

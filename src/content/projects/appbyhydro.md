---
title: JXAU OJ Mobile
summary: Native Android client for the JXAU online judge. Pure Kotlin and Compose, with a built-in code editor.
lang: Kotlin / Jetpack Compose
category: Android
repo: https://github.com/Sunse666/AppByHydro
order: 9
updated: 2026-09-16
---

A third-party client for the university's Hydro-based online judge. **Pure native Kotlin and Compose, no WebView shell.**

## Practice

Browse the problem set, read statements (custom Markdown renderer covering headings, bold and inline code),
submit and poll the judge status (capped at 90 seconds), and run self-tests without counting a submission.

## Code editor

This took the most time, and the whole editor is hand-written in Compose:

- Syntax highlighting: comments, strings, numbers, keywords and built-ins, following the light and dark theme
- Undo / redo with typo coalescing, bound to `Ctrl+Z` / `Ctrl+Y`
- Find and replace: case toggle, replace one or all, match highlighting
- Autocomplete: reserved words, built-ins and identifiers from the current buffer, fully usable with a hardware keyboard
- Editing aids: auto-close brackets, skip an existing closing bracket, smart indent, paired delete, wrap selection, bracket highlighting
- Six bundled programming fonts with adjustable size
- Drafts are saved automatically, so closing the app does not lose code

## Contests and community

Contest list and detail views, with phase badges derived locally from start and end times; contest
problems labelled A through Z; a live scoreboard that refreshes silently every 10 seconds and
highlights your own row; plus rankings, user profiles and submission history.

Fourteen bundled themes. Judge status colors stay fixed so they remain readable in both themes.

> Not affiliated with Hydro or any site running it. Access uses public endpoints as the signed-in user,
> and the app offers no way to bypass permissions or scrape in bulk.

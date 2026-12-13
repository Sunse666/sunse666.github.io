---
title: Selinga Plugin
summary: The plugin branch of Selinga. Triggering moves from a resident tray icon and global hotkey to a call from the host program.
lang: Rust
category: Windows Desktop
repo: https://github.com/Sunse666/Selinga-plugin
order: 12
updated: 2026-10-27
---

A branch of [Selinga](/projects/selinga/). Screenshot, OCR, translation and overlay are all shared;
what changes is the **trigger path**.

## Why split it out

Inside a host process, a tray icon, a global hotkey and a startup entry are either meaningless or
fight the host for the same keys. The semantics of a repeated trigger change too: it should start a
new selection rather than bring the old window forward.

The translation chain, OCR preprocessing, line pairing and overlay rendering are untouched, and
changes are synced both ways.

## Command-line contract

```text
selinga.exe --starpie-action translate [--target-lang <bcp47>] [--display-mode <bilingual|translated>]
```

The presence of `--starpie-action` switches to plugin mode; without it the standalone build starts as
usual. `--region x,y,w,h` lets the host supply the rectangle directly and skip the selection layer.
Any invalid part discards the whole argument and falls back to on-screen selection, because half a
rectangle is worse than none.

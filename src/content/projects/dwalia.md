---
title: Dwalia
summary: A tiling window manager for Windows. Windows snap into non-overlapping tiles, with 8 layouts and virtual workspaces, all driven by the keyboard.
lang: C# / .NET WPF
category: Windows Desktop
repo: https://github.com/Sunse666/Dwalia
featured: true
order: 2
updated: 2026-06-08
---

Windows has no built-in tiling window management, so Dwalia adds it: every window is arranged
into non-overlapping tiles that you switch, resize and reorder from the keyboard.

## Layouts

Eight of them: Dynamic, MasterStack, Monocle, Grid, HorizontalStack, Columns, VerticalStack and BSP.

## Workspaces and controls

- **Virtual workspaces**: five configurable workspaces, each holding its own set of windows
- **Keyboard driven**: every action is an `Alt` combination, so the mouse is never required
- **Corner snapping**: `Ctrl+Alt+` plus an arrow key to jump between columns in the Dynamic layout
- **Resize mode**: `Alt+R` lets you drag the rounded rectangle to swap windows, or drag a splitter to resize
- **Window rules**: route windows to a workspace, float them or make them fullscreen based on process name or title

## Interface

The active window gets a colored border and rounded highlight; the desktop overlay optionally uses
acrylic blur; a fullscreen tint filter can unify the palettes of different applications.

The status bar supports any number of pages: add a `bar_page` name to the config and a page appears.
More than thirty built-in widgets cover volume, weather, stocks, clipboard, idle time and process monitoring.

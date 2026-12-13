---
title: Vimina
summary: Turns the Windows UI into structured text so AI can operate a GUI without a vision model.
lang: C# / .NET 8
category: Dev Tooling
repo: https://github.com/Sunse666/Vimina
featured: true
order: 4
updated: 2026-08-16
---

Built on FlaUI and UIA3, it reads the controls on screen into structured JSON and attaches a letter
label to each one. To click a control, you type its label.

## Why this approach

Showing a model a screenshot and asking it to compute coordinates is expensive, slow and inaccurate.
The Windows accessibility tree already carries each control's position, type and name, so reading
that tree hands the model a list it can reference directly, with no vision model involved.

## Capabilities

- **Label click**: `Alt+F` shows labels, then typing a letter clicks the matching control
- **Coordinate and background clicks**: background clicks never move the pointer
- **Scripts**: the VMA script format, run with `Vimina.exe run ./demo.vma`
- **HTTP API**: listens on `127.0.0.1:51401` only, for scanning windows, clicking and screenshots
- **stdio service**: `Vimina.exe serve` speaks line-delimited JSON-RPC for external programs or models

## Distribution

Two builds: a 3 MB trimmed version that needs the .NET 8 desktop runtime, and a 180 MB self-contained
version that runs straight from the archive.

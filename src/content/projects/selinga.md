---
title: Selinga
summary: A cross-platform screen translator. Drag a transparent box anywhere on screen and its contents are continuously OCR'd and translated.
lang: Rust
category: Windows Desktop
repo: https://github.com/Sunse666/Selinga
featured: true
order: 3
updated: 2026-10-27
---

On launch the screen freezes, you drag out a rectangle, and a floating translation box appears in
that spot. From then on, wherever you drag the box, that is what gets translated.

## Core mechanics

- **Drag to translate**: content inside the box is re-recognized whenever it changes
- **Two-layer cache**: static content goes through frame hashing plus an LRU, avoiding repeated OCR
- **Offline OCR**: uses Windows.Media.Ocr, so recognition works without a network
- **Translation chain fallback**: Tencent TranSmart → Google → MyMemory, moving to the next when one fails
- **AI assist**: the AI button in the box toolbar hands the screenshot to a vision model, doing recognition and translation in one pass

## Display and controls

Bilingual and translated-only modes, with font size adapting to the box. Hovering the box reveals a
toolbar on its right edge: switch display mode, copy the result, change the target language,
re-recognize, translate with AI, pause recognition.

It lives in the system tray. Three global hotkeys (`Ctrl+Alt+H` hide, `Ctrl+Alt+P` pause, `F2`
re-select) work even when the box has no focus, and all of them are configurable in `settings.toml`.

## Edge cases

Multiple monitors with mixed DPI is the hardest part here. The selection layer has to cover the whole
virtual desktop, and selections are recorded in physical pixels; otherwise the box and its contents
drift apart when dragging across screens.

It runs as a single instance, so launching it again just brings the running window forward.
Distribution is a single executable with no runtime to install.

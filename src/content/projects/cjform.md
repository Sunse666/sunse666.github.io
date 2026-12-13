---
title: CjForm
summary: A native Windows UI library for Cangjie. C++ bridges to Win32 and GDI+, and every control is custom-drawn.
lang: Cangjie + C++
category: Core Library
repo: https://github.com/Sunse666/CjForm
featured: true
order: 5
updated: 2026-05-26
---

Cangjie is a programming language released by Huawei. Its ecosystem is still early, and there is
almost nothing usable for desktop UI. CjForm fills that gap: a native control library that calls Win32 directly.

## Structure

```
cjform/
├── widget.cj         Widget interface
├── window.cj         window, event loop, rendering
├── canvas.cj         drawing abstraction
├── bridge.cj         FFI declarations
├── ffi_safe.cj       safe FFI wrappers
├── focus_manager.cj  focus management
├── theme.cj          theme (dark / light)
├── style_sheet.cj    stylesheet
└── layout.cj         layout engine
```

## Why custom drawing

Everything goes through a C++ bridge to the Win32 API and GDI+, and **every control is drawn by hand**
instead of using stock system controls. Native controls are too constrained around DPI scaling and
theming, especially in dark mode, where their appearance varies across Windows versions.
The cost of custom drawing is implementing focus management, hit testing and layout yourself;
the payoff is full control over how it looks.

Clone the repo and run `cjpm run` to see a control demo window.

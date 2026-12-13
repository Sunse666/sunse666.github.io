---
title: dsh-vimina
summary: A plugin that registers Vimina's GUI automation capabilities as native DSH tools, exposing 26 model-visible tools.
lang: TypeScript
category: Dev Tooling
repo: https://github.com/Sunse666/dsh-vimina
order: 13
updated: 2026-08-16
---

A host plugin for [Vimina](/projects/vimina/). It drives the resident `Vimina.exe serve` process over
stdio, mapping each line-delimited JSON-RPC method onto a tool in `ctx.tools`.

## Tool groups

- **Window / scan**: list windows, scan the foreground window, scan by title, find controls by name, find the control at a coordinate, activate a window
- **Click and input**: label click, coordinate click, background click, text input, key press
- **Scripts**: run and control the VMA engine
- **Screenshots**: full screen or a given region

That is 26 model-visible tools in total, so a model can operate the Windows UI by reading the
control tree instead of looking at screenshots.

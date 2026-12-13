---
title: Quera
summary: A keyboard launcher for Windows. Alt+Space searches apps, files, commands and bookmarks, with a built-in calculator and system commands.
lang: C# / .NET 8 WPF
category: Windows Desktop
repo: https://github.com/Sunse666/Quera
featured: true
order: 1
updated: 2026-06-09
---

Press `Alt + Space` to summon the search window and type to search. The goal is to compress
"open anything" into one hotkey plus a few letters.

## What it does

- **File search**: indexes the Start Menu and custom directories
- **Custom commands**: `shell:` / `cmd:` / `ps:` / `run:` prefixes, with administrator elevation
- **Bookmarks and search engines**: triggered by keyword, so `keyword query` jumps straight there
- **Calculator**: typing `2+2*3` shows `= 8` inline
- **System commands**: shut down, restart, lock, sleep
- **Input prefixes**: `>` for commands only, `/` for files only, `@` for bookmarks only
- **Aliases**: map `reboot` to `shutdown /r /t 0`
- **History**: frequently used results float to the top

## One implementation choice

The whole program is written in .NET 8 WPF and **does not depend on WebView**. Launchers are
sensitive to cold start time and resident memory, and a web-based UI drags in an entire runtime for
layout capability this tool does not need.

Global hotkeys, fuzzy matching and indexing all happen in process, with no background service.

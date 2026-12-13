---
title: Estia
summary: A dynamic video wallpaper tool for Windows built on MPV. Drop in one video file and the desktop comes alive.
lang: C# / MPV
category: Windows Desktop
repo: https://github.com/Sunse666/Estia
order: 6
updated: 2026-05-26
---

The idea is simple: one video file, looped on the wallpaper layer, muted by default, and never
blocking icon interaction.

## Tradeoffs

MPV is the playback core rather than a home-grown decoder. The bottleneck for dynamic wallpaper is
decoding and rendering efficiency, and MPV is hard to beat there on stability and resource use,
so writing our own would be pointless.

The program itself only does three things: attach the window to the wallpaper layer, loop playback
according to config, and expose controls from the tray.

## Configuration

INI format, as `config.ini` next to the executable:

```ini
[Settings]
video_path = .\video.mp4
volume = 100
loop = inf
mute = no
speed = 1.0
```

Volume and playback speed are adjustable, and looping versus single play is a toggle.
No runtime needs to be installed; unzip and run.

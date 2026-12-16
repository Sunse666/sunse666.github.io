---
title: Estia
summary: 基于 MPV 的 Windows 动态视频壁纸工具。放一个视频文件就能让桌面动起来。
summaryEn: A dynamic video wallpaper tool for Windows built on MPV. Drop in one video file and the desktop comes alive.
lang: C# / MPV
category: Windows 桌面
repo: https://github.com/Sunse666/Estia
order: 6
updated: 2026-05-26
cover: /covers/estia.webp
---

思路很简单：一个视频文件，循环播放在桌面壁纸层，默认静音，不挡图标操作。

## 取舍

用 MPV 做播放内核而不是自己实现解码。动态壁纸的瓶颈是解码和渲染效率，
MPV 在这方面的稳定性和资源占用都没什么可挑的，自己写一套没有意义。

程序本身只做三件事：把窗口挂到壁纸层、按配置循环播放、在托盘提供控制。

## 配置

INI 格式，程序目录下的 `config.ini`：

```ini
[Settings]
video_path = .\video.mp4
volume = 100
loop = inf
mute = no
speed = 1.0
```

音量和播放速度都能调，循环和单次播放可切换。不需要安装任何运行时，解压就能用。

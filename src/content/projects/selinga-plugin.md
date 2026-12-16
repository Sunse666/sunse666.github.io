---
title: Selinga 插件版
summary: Selinga 的插件分支。触发方式从「托盘常驻 + 全局热键」改为由宿主程序调用。
summaryEn: The plugin branch of Selinga. Triggering moves from a resident tray icon and global hotkey to a call from the host program.
lang: Rust
category: Windows 桌面
repo: https://github.com/Sunse666/Selinga-plugin
order: 12
updated: 2026-10-27
cover: /covers/selinga-plugin.webp
---

[Selinga](../selinga/) 的分支，截图、OCR、翻译和覆盖层全部同源，改的是**触发路径**。

## 为什么要拆开

在「宿主里运行的插件」这个语境下，托盘图标、全局热键、开机自启项要么没有意义，
要么会和宿主抢按键。重复触发时的语义也变了——应该重新框选，而不是把旧窗口拎到前台。

翻译链、OCR 预处理、行配对和覆盖层渲染一行没动，改动会双向同步。

## 命令行契约

```text
selinga.exe --starpie-action translate [--target-lang <bcp47>] [--display-mode <bilingual|translated>]
```

只要有 `--starpie-action` 就进入插件模式；不出现则完全按独立版启动。
`--region x,y,w,h` 可以让宿主直接给定矩形，跳过框选层；任何一段不合法就整体作废，
退回现场框选——半个矩形比没有矩形更糟。

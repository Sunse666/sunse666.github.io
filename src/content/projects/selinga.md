---
title: Selinga
summary: 跨平台屏幕翻译器。拖一个透明框到屏幕任意位置，框内内容持续 OCR 并翻译。
summaryEn: A cross-platform screen translator. Drag a transparent box anywhere on screen and its contents are continuously OCR'd and translated.
lang: Rust
category: Windows 桌面
repo: https://github.com/Sunse666/Selinga
featured: true
order: 3
updated: 2026-10-27
cover: /covers/selinga.webp
---

程序启动后屏幕定格，拖出一个矩形，那个位置就出现一个浮动的翻译方框。之后把方框拖到哪儿，就翻译哪儿的内容。

## 核心机制

- **拖动翻译**：框内内容变化时自动重新识别
- **双层缓存**：静止内容走帧哈希 + LRU，避免重复触发 OCR
- **离线 OCR**：用 Windows.Media.Ocr，不联网也能识别
- **翻译链降级**：腾讯 TranSmart → Google → MyMemory，前一个失败自动切下一个
- **AI 增强**：框工具栏上的 AI 按钮直接把截图交给视觉大模型，识图和翻译一次完成

## 显示与操作

双语对照和纯译文两种模式，字号随框大小自适应。方框悬停时右缘出现工具栏：切换显示模式、复制结果、
切换目标语言、重新识别、AI 翻译、暂停识别。

系统托盘常驻，三个全局热键（`Ctrl+Alt+H` 隐藏、`Ctrl+Alt+P` 暂停、`F2` 重新框选）在方框没有焦点时也能用，
都在 `settings.toml` 里可改。

## 边界情况

多显示器和混合 DPI 是这里最麻烦的部分——框选层要覆盖整个虚拟桌面，
选区按物理像素记录，否则跨屏拖动时框和内容会对不上。

单实例运行，重复启动只会把已运行的窗口拎到前台。分发是单文件可执行程序，不需要安装运行时。

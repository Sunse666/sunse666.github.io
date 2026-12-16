---
title: Vimina
summary: 把 Windows 界面转成结构化文本，让 AI 不用视觉模型也能操作 GUI。
summaryEn: Turns the Windows UI into structured text so AI can operate a GUI without a vision model.
lang: C# / .NET 8
category: 开发工具
repo: https://github.com/Sunse666/Vimina
featured: true
order: 4
updated: 2026-08-16
cover: /covers/vimina.webp
---

基于 FlaUI / UIA3，把界面上的控件读成结构化 JSON，再给每个控件贴一个字母标签。
要点击某个控件，输入它的标签字母就行。

## 为什么这样做

给模型看截图再让它算坐标，贵、慢、还不准。而 Windows 的无障碍树本来就带着控件的位置、
类型和名称——直接读这棵树，模型拿到的是一份可以直接引用的清单，不需要任何视觉模型。

## 能力

- **标签点击**：`Alt+F` 显示标签，输入字母点击对应控件
- **坐标 / 后台点击**：后台点击不移动鼠标指针
- **脚本**：VMA 脚本格式，`Vimina.exe run ./demo.vma`
- **HTTP API**：只监听 `127.0.0.1:51401`，可扫描窗口、点击、截图
- **stdio 服务**：`Vimina.exe serve`，行分隔 JSON-RPC，供外部程序或模型直接调用

## 分发

两个版本：3 MB 的小体积版需要 .NET 8 桌面运行时，180 MB 的自包含版解压即用。

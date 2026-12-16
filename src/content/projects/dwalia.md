---
title: Dwalia
summary: Windows 平铺窗口管理器。窗口自动排成不重叠的磁贴，配 8 种布局和虚拟工作区，全程键盘操作。
summaryEn: A tiling window manager for Windows. Windows snap into non-overlapping tiles, with 8 layouts and virtual workspaces, driven entirely by keyboard.
lang: C# / .NET WPF
category: Windows 桌面
repo: https://github.com/Sunse666/Dwalia
featured: true
order: 2
updated: 2026-06-08
cover: /covers/dwalia.webp
---

Windows 本身没有平铺窗口管理，Dwalia 补上这一块：所有窗口自动排成互不重叠的磁贴，用键盘切换、调整、重排。

## 布局

8 种：Dynamic、MasterStack、Monocle、Grid、HorizontalStack、Columns、VerticalStack、BSP。

## 工作区与操作

- **虚拟工作区**：5 个可配置工作区，各自保有独立的窗口集合
- **键盘驱动**：所有操作走 `Alt` 加按键的组合，可以不碰鼠标
- **角落吸附**：`Ctrl+Alt+` 加方向键，在 Dynamic 布局的列之间跳
- **调整模式**：`Alt+R` 进入后拖动圆角矩形可交换窗口位置，点分割线调大小
- **窗口规则**：按进程名或标题自动决定窗口去哪个工作区、是否浮动、是否全屏

## 界面

活动窗口有彩色边框和圆角高亮；桌面遮罩可选亚克力模糊；支持全屏色调滤镜，
让不同应用的配色在视觉上统一。

状态栏支持任意多个页面——在配置里加一个 `bar_page` 名字就多一页，
内置音量、天气、股票、剪贴板、空闲时间、进程监控等 30 多个组件。

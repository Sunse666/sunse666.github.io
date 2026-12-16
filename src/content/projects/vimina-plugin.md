---
title: dsh-vimina
summary: 把 Vimina 的 GUI 自动化能力注册成 DSH 原生工具的插件，共 26 个模型可见工具。
summaryEn: A plugin that registers Vimina's GUI automation capabilities as native DSH tools, exposing 26 model-visible tools.
lang: TypeScript
category: 开发工具
repo: https://github.com/Sunse666/dsh-vimina
order: 13
updated: 2026-08-16
cover: /covers/vimina-plugin.webp
---

[Vimina](../vimina/) 的宿主插件。通过 stdio 驱动 `Vimina.exe serve` 的常驻服务，
把行分隔 JSON-RPC 的每个方法映射成 `ctx.tools` 上的一个工具。

## 工具分类

- **窗口 / 扫描**：列窗口、扫前台窗口、按标题扫描、按名称查控件、查坐标处控件、激活窗口
- **点击与输入**：标签点击、坐标点击、后台点击、文本输入、按键
- **脚本**：VMA 引擎的执行与控制
- **截图**：全屏或指定区域

一共 26 个模型可见的工具。这样模型操作 Windows 界面时不需要看截图，直接读控件树。

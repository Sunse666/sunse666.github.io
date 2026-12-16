---
title: CjForm
summary: 仓颉语言的 Windows 原生 UI 库。C++ 桥接 Win32 / GDI+，所有控件自绘。
summaryEn: A native Windows UI library for the Cangjie language. C++ bridges to Win32 and GDI+, with every control custom-drawn.
lang: Cangjie + C++
category: 基础库
repo: https://github.com/Sunse666/CjForm
featured: true
order: 5
updated: 2026-05-26
cover: /covers/cjform.webp
---

仓颉是华为推出的编程语言，生态还很初期，桌面上几乎没有可用的 UI 方案。
CjForm 是给它补的一块：一个能直接调 Win32 的原生控件库。

## 结构

```
cjform/
├── widget.cj         Widget 接口
├── window.cj         窗口、事件循环、渲染
├── canvas.cj         绘制抽象
├── bridge.cj         FFI 声明
├── ffi_safe.cj       安全 FFI 封装
├── focus_manager.cj  焦点管理
├── theme.cj          主题（Dark / Light）
├── style_sheet.cj    样式表
└── layout.cj         布局引擎
```

## 为什么自绘

走 C++ 桥接到 Win32 API 和 GDI+，**所有控件自己画**，不用系统原生控件。
原生控件在 DPI 缩放和主题定制上限制太多，尤其是深色模式——系统控件的深色适配在各版本 Windows 上表现不一致。
自绘的代价是要自己实现焦点管理、命中测试和布局，好处是外观完全可控。

Clone 下来 `cjpm run` 就能看到一个控件演示窗口。

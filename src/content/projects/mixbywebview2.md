---
title: Mix
summary: 基于 Tauri 2 + WebView2 的 Chromium 内核浏览器，带标签分组、命令面板和主题系统。
summaryEn: A Chromium-based browser built on Tauri 2 and WebView2, with tab groups, a command palette and a theme system.
lang: Rust / TypeScript
category: Windows 桌面
repo: https://github.com/Sunse666/MixByWebview2
order: 8
updated: 2026-12-01
cover: /covers/mixbywebview2.webp
---

用系统的 WebView2 当渲染内核，省掉自己打包整个 Chromium 的体积，但把浏览器该有的东西补全。

## 浏览

多标签、多窗口、无痕；标签分组（`Ctrl+Shift+G`）、固定标签、撤销关闭（`Ctrl+Shift+T`）；
标签搜索（`Ctrl+Shift+A`）和悬停预览缩略图；后台标签挂起省内存，白名单域名不挂起；
侧边栏放书签、下载和历史；会话恢复、全屏、页内查找。

## 数据

历史和书签都是本地 JSON 文件，可以直接看和改。下载记录、站点权限、按站点缩放各自独立。

## 扩展与脚本

把解压好的扩展文件夹放进 `crx/`，用户脚本放进 `javascript/`。扩展页能看到 WebView2
真实的加载状态——这点比很多套壳浏览器诚实。

## 个性化

9 个颜色加圆角、字号的组合，实时预览，可导入导出。页内翻译点工具栏的「文」原地替换正文，
再点一次还原。界面中英双语。

支持注册为默认浏览器、配置备份与恢复。


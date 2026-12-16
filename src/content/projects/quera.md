---
title: Quera
summary: Windows 键盘启动器。按 Alt+Space 搜索应用、文件、命令和书签，内置计算器和系统命令。
summaryEn: A keyboard launcher for Windows. Alt+Space searches apps, files, commands and bookmarks, with a built-in calculator and system commands.
lang: C# / .NET 8 WPF
category: Windows 桌面
repo: https://github.com/Sunse666/Quera
featured: true
order: 1
updated: 2026-06-09
cover: /covers/quera.webp
---

按 `Alt + Space` 唤出搜索窗，输入即搜。目标是把「打开任何东西」压缩成一次热键加几个字母。

## 能做到什么

- **文件搜索**：索引开始菜单和自定义目录
- **自定义命令**：`shell:` / `cmd:` / `ps:` / `run:` 前缀，支持管理员提权
- **书签与搜索引擎**：用关键字触发，`关键字 查询` 直接跳转
- **计算器**：输入 `2+2*3` 当场显示 `= 8`
- **系统命令**：关机、重启、锁屏、睡眠
- **输入前缀**：`>` 只看命令、`/` 只看文件、`@` 只看书签
- **别名**：把 `reboot` 映射到 `shutdown /r /t 0`
- **历史**：常用结果自动上浮

## 一个实现上的选择

整个程序用 .NET 8 WPF 写，**不依赖 WebView**。启动器这类工具对冷启动时间和常驻内存都很敏感，
用 Web 技术做界面会引入一整套运行时，换来的排版能力在这里并不需要。

全局热键、模糊匹配和索引都是在进程内完成的，没有后台服务。

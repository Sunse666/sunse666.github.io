---
title: JXAU OJ 移动端
summary: 江西农业大学 OJ 的原生 Android 客户端。纯 Kotlin + Compose，自带代码编辑器。
summaryEn: A native Android client for the JXAU online judge. Pure Kotlin and Compose, with a built-in code editor.
lang: Kotlin / Jetpack Compose
category: Android
repo: https://github.com/Sunse666/AppByHydro
order: 9
updated: 2026-09-16
cover: /covers/appbyhydro.webp
---

给学校基于 Hydro 的在线评测系统做的第三方客户端。**纯原生 Kotlin + Jetpack Compose，不用 WebView 套壳。**

## 刷题

题库浏览、题面阅读（自研 Markdown 渲染，支持标题、粗体、行内代码）、提交与评测状态轮询（封顶 90 秒）、
自测运行（不计提交数）。

## 代码编辑器

这是耗时最多的部分，整个编辑器用 Compose 手写：

- 语法高亮：注释、字符串、数字、关键字、内建函数五类，跟随深浅色主题
- 撤销 / 重做，连击自动合并，支持 `Ctrl+Z` / `Ctrl+Y`
- 查找替换：大小写开关、逐个或全部替换、匹配高亮
- 自动补全：保留字、内建函数和当前代码里的标识符，硬件键盘完整可用
- 编辑辅助：自动补配对括号、跳过已有右括号、智能缩进、成对删除、选区包裹、成对高亮
- 6 款内置编程字体，字号可调
- 草稿自动保存，退出不丢代码

## 竞赛与社区

竞赛列表和详情，阶段徽标由起止时间本地推算；竞赛题目 A~Z 标号；
实时成绩表每 10 秒静默刷新，本人行高亮；排行榜、用户主页、提交记录。

14 款内置主题，判题状态色固定不变，深浅色下都可读。

> 与 Hydro 及其部署站点无关，仅通过公开接口以用户本人身份访问，不提供任何绕过权限或批量抓取的能力。

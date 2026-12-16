---
title: Sprime
summary: 基于 Trime 的 Android 输入法。四个 ABI 全打包，可自建配置。
summaryEn: An Android input method based on Trime. All four ABIs packaged, with buildable configuration.
lang: Kotlin / C++
category: Android
repo: https://github.com/Sunse666/Sprime
order: 11
updated: 2026-10-30
cover: /covers/sprime.webp
---

Rime 输入法的 Android 前端，在 Trime 的基础上维护，目标是让四码方案在手机上开箱能用。

支持 `armeabi-v7a`、`arm64-v8a`、`x86`、`x86_64` 四个 ABI，
兼容 Android 5.0 到最新的系统版本。原生部分用 C++ 实现核心的编码与词典匹配，
上层界面用 Kotlin 编写。

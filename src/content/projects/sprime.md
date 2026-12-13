---
title: Sprime
summary: An Android input method based on Trime. All four ABIs packaged, with buildable configuration.
lang: Kotlin / C++
category: Android
repo: https://github.com/Sunse666/Sprime
order: 11
updated: 2026-10-30
---

An Android frontend for the Rime input method, maintained on top of Trime with the goal of making
four-code input schemes work out of the box on a phone.

It ships `armeabi-v7a`, `arm64-v8a`, `x86` and `x86_64`, and covers Android 5.0 through current
releases. The native side implements encoding and dictionary matching in C++, and the UI layer is
written in Kotlin.

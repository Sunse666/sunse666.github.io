---
title: JXAU Toolbox
summary: Android client for the JXAU academic system. CAS login, direct access, with schedules, grades and exam dates.
lang: Kotlin / Jetpack Compose
category: Android
repo: https://github.com/Sunse666/jxautools
order: 10
updated: 2026-09-25
---

An academic system client for students at the same university. Login goes through the campus CAS
authentication (RSA encrypted), data comes straight from the academic system, and everything runs
on device: **no backend, no third-party services**.

## Features

Schedules, grades, exam dates (exportable as `.ics` to the system calendar), enrollment details,
advisor and semester planning.

## Architectural restraint

There is no dependency injection framework and no navigation library in this project:

- A singleton plus `StateFlow` manages configuration and session state
- A `when(tab)` statement handles navigation
- Networking uses OkHttp 4.12 with a hand-written CookieJar, plus Jsoup to dig endpoint paths out of the academic system's menu page

The reasoning: the feature surface of this kind of client is fixed. Pulling in a full framework for
"might expand later" buys slower builds and a steeper ramp for newcomers. Once the judgment is clear,
it is not worth paying for.

The repository holds a **cut-down build without course registration**, derived from a personal Pro
version with the registration module removed. The permission surface is just network access and
network state, and both builds can be installed side by side.

---
title: 江农工具箱
summary: 江西农业大学教务系统安卓客户端。CAS 登录，直连教务，提供课表、成绩、考试安排。
summaryEn: An Android client for the JXAU academic system. CAS login, direct data access, with schedules, grades and exam dates.
lang: Kotlin / Jetpack Compose
category: Android
repo: https://github.com/Sunse666/jxautools
order: 10
updated: 2026-09-25
cover: /covers/jxautools.webp
---

给本校学生做的教务系统客户端。登录走学校 CAS 认证（RSA 加密），数据直连教务系统，**纯本机执行，零后端，零第三方服务**。

## 功能

课表、成绩、考试安排（可导出 .ics 到系统日历）、学籍信息、导师与学期规划。

## 架构上的克制

这个项目里没有依赖注入框架，也没有导航库：

- 单例 + `StateFlow` 管配置和会话状态
- `when(tab)` 管导航
- 网络用 OkHttp 4.12（CookieJar 自己实现）+ Jsoup 从教务主页菜单里挖接口路径

理由是这类客户端的功能面是固定的，为「将来可能要扩展」引入一整套框架，
换来的是编译变慢和新人理解成本变高。判断清楚了就不买单。

仓库里是**去抢课精简版**，从自用的 Pro 版派生，删掉了选课模块，
权限面只剩「联网」和「网络状态」两项，可以两版同机共存。

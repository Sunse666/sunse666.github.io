# Sunse666 个人站

三栏布局的项目展示站，Firefly 风格。Astro 静态站，部署在 `sunse666.github.io`。

## 本地开发

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # 产物在 dist/
npm run preview  # 预览构建结果
```

## 已有功能

**导航**：首页 / 项目 / 文章 / 归档 / 关于，右上角搜索（`Ctrl+K`）、GitHub、RSS、深浅色切换。

**左栏**：头像卡（计数 + 社交）· 公告卡（可关闭）· 音乐播放器 · 分类卡 · 标签云（超过 12 个折叠）。

**右栏**：最新动态时间线 · 站点统计 · 站点信息 · 日历（可翻月，有内容的日期高亮）。

**内容**：项目大卡片（日期 / 分类 / 摘要 / 标签 / 渐变色块）· 分类筛选条 · `?q=` 关键词筛选 · 归档页（全部标签 + Top 10 条形图 + 按年时间线）· 详情页上下篇 · 回到顶部。

**内容页**：项目详情支持 `embed` 的 iframe 内嵌演示，带仿窗口标题栏和「独立标签页打开」出口。

### 布局说明

两侧栏**不做吸顶**（`position: sticky`）。侧栏卡片总高超过视口时，sticky 会把下半截钉在屏幕外，
造成"被截断"的错觉——所以整列随页面正常滚动。手机端（≤860px）自动收成一栏。

## 结构

```
src/
├─ components/
│  ├─ Navbar.astro        顶部玻璃导航（含搜索按钮）
│  ├─ Banner.astro        顶部横幅
│  ├─ ProfileCard.astro   左栏：头像卡
│  ├─ Announcement.astro  左栏：公告卡（可关闭）
│  ├─ Timeline.astro      右栏：最新动态
│  ├─ SiteStats.astro     右栏：站点统计
│  ├─ CategoryBar.astro   分类标签条
│  ├─ PostCard.astro      大卡片（左侧文字 + 右侧渐变色块）
│  ├─ Search.astro        ⌘K / Ctrl+K 唤起的前端搜索
│  └─ Icon.astro          内联 SVG 图标集
├─ layouts/BaseLayout.astro   三栏骨架
├─ pages/
├─ content/projects/      一个项目一个 md
└─ styles/global.css      设计令牌
```

## 主题

配色体系照搬 Firefly 的 **oklch 色相驱动**方案：所有颜色都是
`oklch(明度 彩度 var(--hue))`，改一个 `--hue` 整套配色跟着变。

点右上角齿轮打开外观面板：

- 浅色 / 深色切换
- 0–360 色相滑块，实时预览
- 6 个预设色（森绿 / 青绿 / 天蓝 / 紫罗兰 / 玫红 / 琥珀）

选择存在 localStorage，刷新不丢。默认亮色，不跟随系统。

**改默认色相**：`src/styles/global.css` 里 `:root { --hue: 165; }`。

**两套明度基准**（数值取自 Firefly 原版）：

| 变量 | 亮色 | 深色 |
|---|---|---|
| `--bg` | `oklch(.95 .01)` | `oklch(.16 .014)` |
| `--card` | `#fff` | `oklch(.23 .015)` |
| `--primary` | `oklch(.7 .14)` | `oklch(.75 .14)` |
| `--fg` | `oklch(.28 .02)` | `oklch(.92 .01)` |

## 换头像和横幅

- 头像：替换 `public/avatar.png`（正方形，建议 400×400 以上）
- 横幅：默认是**跟随色相的 CSS 渐变**，不需要图片。想换成自己的图，
  把文件放进 `public/`，在 `src/consts.ts` 里设 `SITE.bannerImage = "/banner.jpg"`

## 加项目

在 `src/content/projects/` 新建 md，文件名即 URL：

```markdown
---
title: Quera
summary: 一句话说清这是什么，列表和卡片都用它
lang: C# / .NET 8 WPF
category: Windows 桌面        # 自由填，新分类会自动出现在筛选条里
repo: https://github.com/Sunse666/Quera
demo: https://example.com     # 可选
embed: https://example.com    # 可选，填了详情页出现 iframe
featured: true                # true 进首页置顶区
order: 1
updated: 2026-06-09
---
```

## 统计数据

侧栏的「站点统计」由 `src/pages/index.astro` 里的 `stats` 数组生成，
用的是真实数据：项目数、分类数、技术栈数、精选数、开源数、运营天数。
「运营时长」从 `src/consts.ts` 的 `SITE.since` 算起，改成你的建站日期即可。

「最新动态」是 `index.astro` 里手写的 `timeline` 数组——**这个需要你自己维护**，
因为静态站没法自动聚合 GitHub 动态。

## 搜索

`/search-index.json` 在构建时生成，前端按标题/摘要/关键词打分排序。
按 `Ctrl+K`（Mac 是 `⌘K`）或点导航栏搜索按钮唤起。

## 部署

推 `main` 触发 `.github/workflows/deploy.yml`。首次需要在仓库
**Settings → Pages → Source** 选 **GitHub Actions**。

### 产物大小

当前约 846 KB。主要构成：21 个 HTML（合计 676 KB）、CSS 31 KB、头像 71 KB、音乐 21 KB、OG 图 38 KB。

音乐已从 WAV（388 KB）转成 MP3（21 KB），头像从 400px 缩到 200px（200 KB → 71 KB）。

### 上线检查

域名已经全部指向 `https://sunse666.github.io`，三处一致，无需再改：
`astro.config.mjs` 的 `site`、`src/consts.ts` 的 `SITE.url`、`public/robots.txt` 的 Sitemap 地址。
换域名时这三处要一起改，否则会影响 canonical / RSS / sitemap。

`SOCIALS` 里的 Email 目前是注释状态，想公开时再取消注释并填真实地址。

### 类型检查

`npm run check` 依赖 `@astrojs/check` + `typescript`（已在 devDependencies 里），可直接运行。
`package.json` 里的 `overrides` 是必需的：`@astrojs/astro2tsx` 的 wasm 模块需要
`@emnapi/runtime` 2.x，而 sharp 会把它顶成 1.x，不锁的话 `astro check` 会报
`convertToTsx is not a function`。

## 说明

- Astro 锁在 6.x（本机 Node 22.20.0，Astro 7 要求 >= 22.23.4）
- 卡片右侧的色块是 CSS 渐变，不是图片。想换成项目截图的话，
  改 `src/components/PostCard.astro` 的 `.cover`，图片放 `src/assets/`
- 响应式：1200px 以下收右栏，860px 以下收成一栏

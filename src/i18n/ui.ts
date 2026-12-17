/** Supported locales; Chinese is the default at the root path. */
export const languages = {
  zh: "中文",
  en: "English",
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = "zh";

const zh = {
  "site.subtitle": "Windows 桌面工具 · 系统级开发",
  "site.description":
    "写 Windows 桌面工具、系统级自动化，也做 Android 应用和一些底层库。这里是做过的东西的清单。",

  "nav.home": "首页",
  "nav.projects": "项目",
  "nav.blog": "文章",
  "nav.archive": "归档",
  "nav.about": "关于",
  "nav.group.blog": "内容",
  "nav.search": "搜索",
  "nav.appearance": "外观设置",

  "footer.built": "用 Astro 构建 · 托管于 GitHub Pages",

  "card.notice": "公告",
  "notice.body":
    "这里是我的个人项目站，收录了 {count} 个开源项目：Windows 桌面工具、Android 应用、开发工具和底层库。大部分源码在 GitHub 上可以直接查看。",
  "notice.link": "浏览全部项目",
  "card.music": "音乐",
  "card.categories": "分类",
  "card.tags": "标签",
  "card.timeline": "最新动态",
  "card.stats": "站点统计",
  "card.info": "站点信息",
  "card.appearance": "外观",
  "toc.title": "目录",
  "toc.empty": "本页暂无目录",

  "action.dismiss": "关闭公告",
  "action.backToTop": "回到顶部",
  "action.playPause": "播放 / 暂停",
  "action.mute": "静音",
  "action.close": "关闭",
  "action.clearFilter": "清除筛选",
  "action.showAll": "展开全部",
  "action.showLess": "收起",

  "label.pinned": "置顶",
  "label.projects": "项目",
  "label.posts": "文章",
  "label.more": "更多",
  "label.build": "构建平台",
  "label.version": "站点版本",
  "label.license": "内容许可",

  "stats.projects": "项目",
  "stats.categories": "分类",
  "stats.stacks": "技术栈",
  "stats.featured": "精选",
  "stats.openSource": "开源",
  "stats.uptime": "运营",
  "stats.days": "天",

  "search.placeholder": "搜索项目、文章、技术栈…",
  "search.hint": "输入关键字开始搜索",
  "search.empty": "没有找到相关内容",
  "search.typeProject": "项目",
  "search.typePost": "文章",

  "theme.light": "浅色",
  "theme.dark": "深色",
  "theme.hue": "主题色",
  "theme.hueAria": "主题色相",
  "theme.tip": "所有颜色都由色相推导，改一个值整套配色跟着变。",
  "theme.preset.forest": "森绿",
  "theme.preset.teal": "青绿",
  "theme.preset.sky": "天蓝",
  "theme.preset.violet": "紫罗兰",
  "theme.preset.rose": "玫红",
  "theme.preset.amber": "琥珀",

  "home.allProjects": "全部项目",
  "home.viewAll": "查看全部 {count} 个项目",

  "projects.title": "项目",
  "projects.subtitle": "{count} 个开源项目，分 {groups} 类",
  "projects.all": "全部",
  "projects.filter": "筛选：",
  "projects.updated": "{date} 更新",
  "projects.runFullscreen": "全屏运行",
  "projects.liveDemo": "在线演示",
  "projects.demoTitle": "{title} 在线演示",
  "projects.source": "源码",
  "projects.openTab": "在独立标签页打开",
  "projects.viewOnGitHub": "在 GitHub 上查看",
  "projects.prev": "上一个",
  "projects.next": "下一个",

  "blog.title": "文章",
  "blog.subtitle": "{count} 篇",
  "blog.subtitleEmpty": "偶尔写一些实现细节",
  "blog.all": "全部",
  "blog.fallbackCategory": "随笔",
  "blog.emptyTitle": "还没有文章",
  "blog.emptyBody": "目前这个站主要用来放项目。等有想写的东西，会出现在这里。",
  "blog.emptyAction": "先看看项目 →",
  "blog.older": "更早",
  "blog.newer": "更新",

  "archive.title": "归档",
  "archive.subtitle": "{count} 条内容，{tags} 个标签",
  "archive.items": "{count} 项",
  "archive.kindProject": "项目",
  "archive.kindPost": "文章",

  "about.title": "关于",
  "about.p1":
    "我是 {author}。主要方向是 Windows 桌面开发——窗口管理、启动器、输入法、界面自动化这一类贴着系统走的东西，同时也做 Android 应用和一些底层库。",
  "about.p2":
    "偏好原生实现。能不用 WebView 就不用，能不为一个小功能引入一整套框架就不引入。这不是教条，是因为这类工具对启动速度、常驻内存和系统集成度的要求，往往比界面的可塑性更重要。",
  "about.p3":
    "另一条线是给 AI 做工具。Vimina 把 Windows 的控件树转成结构化文本，让模型不需要视觉模型也能操作 GUI；Selinga 把 OCR 和大模型接在屏幕任意一个矩形上。",
  "about.p4": "还有一个持续很久的兴趣是输入法。Sprime 是基于 Rime 的 Android 输入法，四码方案在手机上一直缺一个好用的前端。",
  "about.stacks": "技术分布",
  "about.contact": "联系",

  "cal.prev": "上个月",
  "cal.next": "下个月",
  "cal.week": "日,一,二,三,四,五,六",
  "cal.title": "{year}年{month}月",
  "nav.badge.zh": "中",
  "nav.badge.en": "EN",
  "nav.switchTo": "切换到英文",
  "readingTime.empty": "1 分钟",
  "readingTime.value": "{minutes} 分钟",

  "category.windows": "Windows 桌面",
  "category.dev": "开发工具",
  "category.core": "基础库",
  "category.network": "网络服务",
  "category.android": "Android",

  "error.title": "404 页面未找到",
  "error.lead": "链接可能过期了，或者地址打错了一个字母。",
  "error.home": "回首页",
  "error.projects": "看看项目",
};

const en: Record<keyof typeof zh, string> = {
  "site.subtitle": "Windows desktop tools and systems work",
  "site.description":
    "I build Windows desktop tools and systems automation, along with Android apps and lower-level libraries. This is the list of what I have shipped.",

  "nav.home": "Home",
  "nav.projects": "Projects",
  "nav.blog": "Blog",
  "nav.archive": "Archive",
  "nav.about": "About",
  "nav.group.blog": "Content",
  "nav.search": "Search",
  "nav.appearance": "Appearance",

  "footer.built": "Built with Astro · Hosted on GitHub Pages",

  "card.notice": "Notice",
  "notice.body":
    "This is my personal project site, collecting {count} open-source projects: Windows desktop tools, Android apps, developer tooling and core libraries. Most of the source is readable on GitHub.",
  "notice.link": "Browse all projects",
  "card.music": "Music",
  "card.categories": "Categories",
  "card.tags": "Tags",
  "card.timeline": "Latest activity",
  "card.stats": "Site stats",
  "card.info": "Site info",
  "card.appearance": "Appearance",
  "toc.title": "Contents",
  "toc.empty": "No headings on this page",

  "action.dismiss": "Dismiss notice",
  "action.backToTop": "Back to top",
  "action.playPause": "Play or pause",
  "action.mute": "Mute",
  "action.close": "Close",
  "action.clearFilter": "Clear filter",
  "action.showAll": "Show all",
  "action.showLess": "Show less",

  "label.pinned": "Pinned",
  "label.projects": "Projects",
  "label.posts": "Posts",
  "label.more": "More",
  "label.build": "Build",
  "label.version": "Version",
  "label.license": "License",

  "stats.projects": "Projects",
  "stats.categories": "Categories",
  "stats.stacks": "Stacks",
  "stats.featured": "Featured",
  "stats.openSource": "Open source",
  "stats.uptime": "Uptime",
  "stats.days": "days",

  "search.placeholder": "Search projects, posts, stacks…",
  "search.hint": "Type to start searching",
  "search.empty": "No results found",
  "search.typeProject": "Project",
  "search.typePost": "Post",

  "theme.light": "Light",
  "theme.dark": "Dark",
  "theme.hue": "Accent hue",
  "theme.hueAria": "Accent hue",
  "theme.tip": "Every color is derived from the hue, so one value restyles the whole palette.",
  "theme.preset.forest": "Forest",
  "theme.preset.teal": "Teal",
  "theme.preset.sky": "Sky",
  "theme.preset.violet": "Violet",
  "theme.preset.rose": "Rose",
  "theme.preset.amber": "Amber",

  "home.allProjects": "All projects",
  "home.viewAll": "View all {count} projects",

  "projects.title": "Projects",
  "projects.subtitle": "{count} open-source projects across {groups} categories",
  "projects.all": "All",
  "projects.filter": "Filter:",
  "projects.updated": "Updated {date}",
  "projects.runFullscreen": "Run fullscreen",
  "projects.liveDemo": "Live demo",
  "projects.demoTitle": "{title} live demo",
  "projects.source": "Source",
  "projects.openTab": "Open in a new tab",
  "projects.viewOnGitHub": "View on GitHub",
  "projects.prev": "Previous",
  "projects.next": "Next",

  "blog.title": "Blog",
  "blog.subtitle": "{count} posts",
  "blog.subtitleEmpty": "Occasional implementation notes",
  "blog.all": "All",
  "blog.fallbackCategory": "Notes",
  "blog.emptyTitle": "No posts yet",
  "blog.emptyBody": "This site is mostly a project showcase. Anything worth writing will show up here.",
  "blog.emptyAction": "Browse projects →",
  "blog.older": "Older",
  "blog.newer": "Newer",

  "archive.title": "Archive",
  "archive.subtitle": "{count} entries across {tags} tags",
  "archive.items": "{count} items",
  "archive.kindProject": "Project",
  "archive.kindPost": "Post",

  "about.title": "About",
  "about.p1":
    "I'm {author}. My main focus is Windows desktop development: window management, launchers, input methods and UI automation, the kind of work that sits close to the system. I also build Android apps and a few lower-level libraries.",
  "about.p2":
    "I prefer native implementations, avoiding WebView where I can and avoiding a whole framework for one small feature. This isn't dogma: for these tools, cold start time, resident memory and system integration usually matter more than a flexible UI.",
  "about.p3":
    "The other thread is building tools for AI. Vimina turns the Windows control tree into structured text so a model can drive a GUI without a vision model; Selinga attaches OCR and an LLM to any rectangle on screen.",
  "about.p4":
    "One long-running interest is input methods. Sprime is a Rime-based Android IME; four-code schemes have never had a good phone frontend.",
  "about.stacks": "Stack breakdown",
  "about.contact": "Contact",

  "cal.prev": "Previous month",
  "cal.next": "Next month",
  "cal.week": "S,M,T,W,T,F,S",
  "cal.title": "{year}-{month}",
  "nav.badge.zh": "中",
  "nav.badge.en": "EN",
  "nav.switchTo": "Switch to Chinese",
  "readingTime.empty": "1 min",
  "readingTime.value": "{minutes} min",

  "category.windows": "Windows Desktop",
  "category.dev": "Dev Tooling",
  "category.core": "Core Library",
  "category.network": "Network Service",
  "category.android": "Android",

  "error.title": "404 page not found",
  "error.lead": "The link may have expired, or the address has a typo.",
  "error.home": "Back home",
  "error.projects": "Browse projects",
};

export const ui: Record<Lang, Record<keyof typeof zh, string>> = { zh, en };

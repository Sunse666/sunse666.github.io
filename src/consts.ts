export const SITE = {
  title: "Sunse666",
  subtitle: "Windows 桌面工具 · 系统级开发",
  description:
    "写 Windows 桌面工具、系统级自动化，也做 Android 应用和一些底层库。这里是做过的东西的清单。",
  url: "https://sunse666.github.io",
  author: "Sunse666",
  locale: "zh-CN",
  avatar: "/avatar.png",
  ogImage: "/og.jpg",
  /** Banner image path (e.g. "/banner.jpg"); empty falls back to the hue gradient. */
  bannerImage: "",
  /** Site launch date, used for the uptime stat. */
  since: "2026-05-01",
  version: "v1.0.0",
  buildPlatform: "GitHub Pages",
  license: "CC BY-NC-SA 4.0",
};

export const NAV = [
  { href: "/", label: "首页", icon: "home" },
  { href: "/projects", label: "项目", icon: "folder" },
  { href: "/blog", label: "文章", icon: "note" },
  { href: "/archive", label: "归档", icon: "layers" },
  { href: "/about", label: "关于", icon: "user" },
];

export const SOCIALS = [
  { href: "https://github.com/Sunse666", label: "GitHub", icon: "github" },
  // Uncomment to expose a public email address.
  // { href: "mailto:you@example.com", label: "Email", icon: "mail" },
  { href: "/rss.xml", label: "RSS", icon: "rss" },
];

export const ANNOUNCEMENT = {
  title: "公告",
  body: "这里是我的个人项目站，收录了 15 个开源项目：Windows 桌面工具、Android 应用、开发工具和底层库。大部分源码在 GitHub 上可以直接查看。",
  link: { href: "/projects", label: "浏览全部项目" },
};

/** Sidebar player track; audio files live in public/music/. */
export const MUSIC = {
  title: "Ambient No.1",
  artist: "Sunse666",
  src: "/music/ambient.mp3",
};

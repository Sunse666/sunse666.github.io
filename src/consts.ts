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
  /** 想用自己的横幅图就填路径（如 "/banner.jpg"），留空则用跟随色相的 CSS 渐变 */
  bannerImage: "",
  /** 建站时间 */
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
  // 想公开邮箱就取消下面这行注释并改成真实地址
  // { href: "mailto:you@example.com", label: "Email", icon: "mail" },
  { href: "/rss.xml", label: "RSS", icon: "rss" },
];

export const ANNOUNCEMENT = {
  title: "公告",
  body: "这里是我的个人项目站，收录了 15 个开源项目：Windows 桌面工具、Android 应用、开发工具和底层库。大部分源码在 GitHub 上可以直接查看。",
  link: { href: "/projects", label: "浏览全部项目" },
};

/** 侧栏音乐播放器曲目，音频文件放在 public/music/ */
export const MUSIC = {
  title: "Ambient No.1",
  artist: "Sunse666",
  src: "/music/ambient.mp3",
};

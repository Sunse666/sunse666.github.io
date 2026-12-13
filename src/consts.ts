/** Locale independent site facts; all copy lives in src/i18n/ui.ts. */
export const SITE = {
  title: "Sunse666",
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

export const SOCIALS = [
  { href: "https://github.com/Sunse666", label: "GitHub", icon: "github" },
  // Uncomment to expose a public email address.
  // { href: "mailto:you@example.com", label: "Email", icon: "mail" },
  { href: "/rss.xml", label: "RSS", icon: "rss" },
];

/** Announcement copy lives in src/i18n/ui.ts; only the target is shared. */
export const ANNOUNCEMENT = {
  href: "/projects",
};

/** Sidebar player track; audio files live in public/music/. */
export const MUSIC = {
  title: "Ambient No.1",
  artist: "Sunse666",
  src: "/music/ambient.mp3",
};

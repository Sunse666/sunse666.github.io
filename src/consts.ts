import pkg from "../package.json";

/** Default accent hue; applied to <html> as --hue on every page. */
export const DEFAULT_HUE = 165;

/** Locale independent site facts; all copy lives in src/i18n/ui.ts. */
export const SITE = {
  title: "Sunse666",
  url: "https://sunse666.github.io",
  author: "Sunse666",
  avatar: "/avatar.png",
  ogImage: "/og.jpg",
  /** Banner images; one is picked at random per load. Empty falls back to the hue gradient. */
  bannerImages: [
    "/banners/banner-1.webp",
    "/banners/banner-2.webp",
    "/banners/banner-3.webp",
    "/banners/banner-4.webp",
    "/banners/banner-5.webp",
  ],
  /** Site launch date, used for the uptime stat. */
  since: "2026-05-01",
  /** Derived from package.json so the site and the package never drift. */
  version: `v${pkg.version}`,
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

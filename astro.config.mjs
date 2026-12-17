import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { SITE } from "./src/consts.ts";

export default defineConfig({
  // Root-path site, so no base. Shared with SITE.url in src/consts.ts.
  site: SITE.url,
  integrations: [
    sitemap({
      i18n: {
        // Chinese is served at the root, English under /en/.
        defaultLocale: "zh",
        locales: { zh: "zh-CN", en: "en" },
      },
    }),
  ],
  markdown: {
    shikiConfig: {
      themes: { light: "one-light", dark: "one-dark-pro" },
      wrap: false,
    },
  },
});

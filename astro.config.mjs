import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  // 根路径站点（<user>.github.io），不需要 base
  // 上线前改成真实地址，且要与 src/consts.ts 的 SITE.url 一致
  site: "https://sunse666.github.io",
  integrations: [sitemap()],
  markdown: {
    shikiConfig: {
      themes: { light: "github-light", dark: "github-dark-default" },
      wrap: false,
    },
  },
});

import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import { SITE } from "./src/consts.ts";
import rehypeCallouts from "rehype-callouts";
import rehypeFigure from "./src/plugins/rehype-figure.mjs";
import rehypeExternalLinks from "./src/plugins/rehype-external-links.mjs";
import {
  transformerMetaHighlight,
  transformerNotationDiff,
  transformerNotationErrorLevel,
  transformerNotationFocus,
  transformerNotationHighlight,
} from "@shikijs/transformers";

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
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex, rehypeCallouts, rehypeFigure, [rehypeExternalLinks, { siteUrl: SITE.url }]],
    shikiConfig: {
      themes: { light: "one-light", dark: "one-dark-pro" },
      wrap: false,
      transformers: [
        transformerNotationDiff(),
        transformerNotationHighlight(),
        transformerNotationFocus(),
        transformerNotationErrorLevel(),
        transformerMetaHighlight(),
      ],
    },
  },
});

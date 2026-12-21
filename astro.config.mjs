import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import { SITE } from "./src/consts.ts";
import rehypeCallouts from "rehype-callouts";
import rehypeFigure from "./src/plugins/rehype-figure.mjs";
import rehypeImages from "./src/plugins/rehype-images.mjs";
import rehypeCodeGroup from "./src/plugins/rehype-code-group.mjs";
import rehypeExternalLinks from "./src/plugins/rehype-external-links.mjs";
import { remarkMermaid } from "./src/plugins/remark-mermaid.mjs";
import { rehypeMermaid } from "./src/plugins/rehype-mermaid.mjs";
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
    remarkPlugins: [remarkMath, remarkMermaid],
    rehypePlugins: [rehypeKatex, rehypeCallouts, rehypeMermaid, rehypeFigure, rehypeImages, rehypeCodeGroup, [rehypeExternalLinks, { siteUrl: SITE.url }]],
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

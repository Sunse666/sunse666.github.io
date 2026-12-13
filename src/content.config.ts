import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({ base: "./src/content/blog", pattern: "**/*.{md,mdx}" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ base: "./src/content/projects", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string(),
    /** 一句话说清这是什么，列表和首页都用它 */
    summary: z.string(),
    /** 主要实现语言 */
    lang: z.string(),
    /** 分组：Windows 桌面 / Android / 开发工具 / 基础库 / 网络服务 */
    category: z.string(),
    repo: z.url().optional(),
    /** 「在线演示」按钮的地址 */
    demo: z.url().optional(),
    /** 可在详情页 iframe 内嵌的地址 */
    embed: z.url().optional(),
    /** 首页是否展示 */
    featured: z.boolean().default(false),
    /** 排序，小的在前 */
    order: z.number().default(99),
    /** 最后更新时间 */
    updated: z.coerce.date().optional(),
  }),
});

export const collections = { blog, projects };

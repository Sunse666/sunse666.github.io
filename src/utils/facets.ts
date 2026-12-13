import { getCollection } from "astro:content";

export interface Facet {
  label: string;
  count: number;
  href: string;
}

/**
 * 分类名的锚点 id。
 * 中文分类直接当 id 会带空格（如 "Windows 桌面"），跨浏览器行为不一致，
 * 统一转成 cat-<UTF-8 hex>，保证生成的 id 与链接完全对得上。
 */
export function anchorId(label: string): string {
  const bytes = new TextEncoder().encode(label);
  let hex = "";
  for (const b of bytes) hex += b.toString(16).padStart(2, "0");
  return `cat-${hex}`;
}

/** 项目分类与语言标签，供各页侧栏复用 */
export async function projectFacets() {
  const projects = await getCollection("projects");

  const catCount = new Map<string, number>();
  for (const p of projects) catCount.set(p.data.category, (catCount.get(p.data.category) ?? 0) + 1);
  const categories: Facet[] = [...catCount.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([label, count]) => ({ label, count, href: `/projects#${anchorId(label)}` }));

  const langCount = new Map<string, number>();
  for (const p of projects)
    for (const l of p.data.lang.split(" / ")) langCount.set(l, (langCount.get(l) ?? 0) + 1);
  const tags: Facet[] = [...langCount.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([label, count]) => ({ label, count, href: `/projects/?q=${encodeURIComponent(label)}` }));

  const pad2 = (n: number) => String(n).padStart(2, "0");
  const calendarMarks = projects
    .filter((p) => p.data.updated)
    .map((p) => {
      const d = p.data.updated!;
      return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
    });

  return { categories, tags, calendarMarks, total: projects.length };
}

import { getCollection } from "astro:content";
import { defaultLang, type Lang } from "../i18n/ui";
import { useTranslations } from "../i18n/utils";

export interface Facet {
  label: string;
  count: number;
  href: string;
}

/** Raw Chinese category names map to a stable dictionary key. */
const CATEGORY_KEY: Record<string, string> = {
  "Windows 桌面": "category.windows",
  Android: "category.android",
  开发工具: "category.dev",
  基础库: "category.core",
  网络服务: "category.network",
};

export function categoryLabel(category: string, lang: Lang): string {
  if (lang === defaultLang) return category;
  const key = CATEGORY_KEY[category];
  return key ? useTranslations(lang)(key) : category;
}

/** Stable anchor id for a category; hex keeps ids free of spaces. */
export function anchorId(label: string): string {
  const bytes = new TextEncoder().encode(label);
  let hex = "";
  for (const b of bytes) hex += b.toString(16).padStart(2, "0");
  return `cat-${hex}`;
}

/** Category, tag and calendar data shared by the sidebars. */
export async function projectFacets(lang: Lang = defaultLang) {
  const projects = await getCollection("projects");
  const prefix = lang === defaultLang ? "" : `/${lang}`;

  const catCount = new Map<string, number>();
  for (const p of projects)
    catCount.set(p.data.category, (catCount.get(p.data.category) ?? 0) + 1);

  const categories: Facet[] = [...catCount.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([raw, count]) => ({
      label: categoryLabel(raw, lang),
      count,
      href: `${prefix}/projects#${anchorId(raw)}`,
    }));

  const langCount = new Map<string, number>();
  for (const p of projects)
    for (const l of p.data.lang.split(" / ")) langCount.set(l, (langCount.get(l) ?? 0) + 1);
  const tags: Facet[] = [...langCount.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([label, count]) => ({
      label,
      count,
      href: `${prefix}/projects/?q=${encodeURIComponent(label)}`,
    }));

  const pad2 = (n: number) => String(n).padStart(2, "0");
  const calendarMarks = projects
    .filter((p) => p.data.updated)
    .map((p) => {
      const d = p.data.updated!;
      return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
    });

  return {
    categories,
    tags,
    calendarMarks,
    total: projects.length,
    categoryLabel: (raw: string) => categoryLabel(raw, lang),
  };
}

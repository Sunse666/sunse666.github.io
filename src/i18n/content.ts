import { getCollection, type CollectionEntry } from "astro:content";
import { defaultLang, type Lang } from "./ui";

/** Projects are language-neutral; the body may link to other project URLs. */
export function localizeBody(body: string | undefined, lang: Lang): string {
  if (!body) return "";
  if (lang === defaultLang) return body;
  return body.replace(/\]\(\/projects\/([^/)#]+)\/?\)/g, `](/projects/${lang}/$1/)`);
}

/** Blog posts live under locale folders when a translation exists. */
export function postLang(id: string): Lang {
  const [first] = id.split("/");
  return first === "en" ? "en" : defaultLang;
}

/** Strip the locale folder so URLs stay stable across languages. */
export function postSlug(id: string): string {
  const parts = id.split("/");
  return parts.length > 1 ? parts.slice(1).join("/") : parts[0];
}

export async function getPosts(lang: Lang) {
  const posts = await getCollection("blog", ({ data }) => !data.draft);
  return posts
    .filter((p) => postLang(p.id) === lang)
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export type Post = CollectionEntry<"blog">;

/** Project title for a locale, falling back to the Chinese original. */
export function projectTitle(project: CollectionEntry<"projects">, lang: Lang): string {
  return lang === defaultLang ? project.data.title : (project.data.titleEn ?? project.data.title);
}

/** Project summary for a locale, falling back to the Chinese original. */
export function projectSummary(project: CollectionEntry<"projects">, lang: Lang): string {
  return lang === defaultLang ? project.data.summary : (project.data.summaryEn ?? project.data.summary);
}

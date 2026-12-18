import { getCollection, type CollectionEntry } from "astro:content";
import { defaultLang, type Lang } from "./ui";

/** Blog posts live under locale folders when a translation exists. */
export function postLang(id: string): Lang {
  const [first] = id.split("/");
  return first === "en" ? "en" : defaultLang;
}

/** Strip only the en/ prefix so nested zh posts keep their folders. */
export function postSlug(id: string): string {
  return id.startsWith("en/") ? id.slice(3) : id;
}

export async function getPosts(lang: Lang) {
  const posts = await getCollection("blog", ({ data }) => !data.draft);
  return posts
    .filter((p) => postLang(p.id) === lang)
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** The post with the same slug in the other locale, if one exists. */
export async function getTranslation(post: CollectionEntry<"blog">, lang: Lang) {
  const slug = postSlug(post.id);
  const other: Lang = lang === "en" ? "zh" : "en";
  const posts = await getCollection("blog", ({ data }) => !data.draft);
  return posts.find((p) => postLang(p.id) === other && postSlug(p.id) === slug);
}

/** Project title for a locale, falling back to the Chinese original. */
export function projectTitle(project: CollectionEntry<"projects">, lang: Lang): string {
  return lang === defaultLang ? project.data.title : (project.data.titleEn ?? project.data.title);
}

/** Project summary for a locale, falling back to the Chinese original. */
export function projectSummary(project: CollectionEntry<"projects">, lang: Lang): string {
  return lang === defaultLang ? project.data.summary : (project.data.summaryEn ?? project.data.summary);
}

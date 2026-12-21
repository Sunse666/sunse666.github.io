import type { APIContext } from "astro";
import { getCollection } from "astro:content";
import { SITE } from "../consts";
import { postLang, postSlug } from "../i18n/content";
import { ui } from "../i18n/ui";
import { atomFeed } from "../utils/feed";

/** Build an Atom feed for one locale; the Chinese feed stays at /atom.xml. */
export async function GET(context: APIContext) {
  const isEn = context.url.pathname.startsWith("/en/");
  const lang = isEn ? "en" : "zh";
  const site = context.site ?? SITE.url;
  const posts = (await getCollection("blog", ({ data }) => !data.draft))
    .filter((p) => postLang(p.id) === lang)
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

  const xml = atomFeed({
    title: SITE.title,
    subtitle: ui[lang]["site.description"],
    author: SITE.author,
    lang: isEn ? "en" : "zh-CN",
    site: new URL(isEn ? "/en/" : "/", site).href,
    feedUrl: new URL(isEn ? "/en/atom.xml" : "/atom.xml", site).href,
    entries: posts.map((post) => ({
      title: post.data.title,
      link: new URL(isEn ? `/en/blog/${postSlug(post.id)}/` : `/blog/${postSlug(post.id)}/`, site).href,
      summary: post.data.description,
      published: post.data.pubDate,
      updated: post.data.updatedDate,
      tags: post.data.tags,
    })),
  });

  return new Response(xml, {
    headers: { "Content-Type": "application/atom+xml; charset=utf-8" },
  });
}

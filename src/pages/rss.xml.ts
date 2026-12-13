import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getCollection } from "astro:content";
import { SITE } from "../consts";
import { postLang, postSlug } from "../i18n/content";
import { ui } from "../i18n/ui";

/** Build a feed for one locale; the Chinese feed stays at /rss.xml. */
export async function GET(context: APIContext) {
  const isEn = context.url.pathname.startsWith("/en/");
  const posts = (await getCollection("blog", ({ data }) => !data.draft))
    .filter((p) => postLang(p.id) === (isEn ? "en" : "zh"))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

  return rss({
    title: SITE.title,
    description: ui[isEn ? "en" : "zh"]["site.description"],
    site: context.site ?? SITE.url,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: isEn ? `/en/blog/${postSlug(post.id)}/` : `/blog/${postSlug(post.id)}/`,
      categories: post.data.tags,
    })),
    customData: `<language>${isEn ? "en" : "zh-cn"}</language>`,
  });
}

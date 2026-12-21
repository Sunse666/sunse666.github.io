import { getCollection } from "astro:content";
import { ui } from "../i18n/ui";
import { postSlug, postLang } from "../i18n/content";
import { categoryLabel } from "../utils/facets";
import { markdownToText } from "../utils/search";

/** One index per locale so the client search can link to the right tree. */
export async function GET() {
  const projects = await getCollection("projects");
  const posts = (await getCollection("blog", ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  const index = [
    ...projects.map((p) => ({
      type: ui.zh["search.typeProject"],
      title: p.data.title,
      desc: p.data.summary,
      href: `/projects/${p.id}/`,
      keywords: [
        p.data.category,
        p.data.lang,
        ...p.data.summary.split(/\s+/),
        markdownToText(p.body ?? ""),
      ].join(" "),
      lang: "zh",
    })),
    ...projects.map((p) => ({
      type: ui.en["search.typeProject"],
      title: p.data.titleEn ?? p.data.title,
      desc: p.data.summaryEn ?? p.data.summary,
      href: `/en/projects/${p.id}/`,
      keywords: [
        categoryLabel(p.data.category, "en"),
        p.data.lang,
        p.data.titleEn ?? p.data.title,
        p.data.summaryEn ?? p.data.summary,
        markdownToText(p.body ?? ""),
      ].join(" "),
      lang: "en",
    })),
    ...posts.map((p) => ({
      type: ui[postLang(p.id)]["search.typePost"],
      title: p.data.title,
      desc: p.data.description,
      href: postLang(p.id) === "en" ? `/en/blog/${postSlug(p.id)}/` : `/blog/${postSlug(p.id)}/`,
      keywords: [
        p.data.title,
        p.data.description,
        ...p.data.tags,
        ...(p.data.password ? [] : [markdownToText(p.body ?? "")]),
      ].join(" "),
      lang: postLang(p.id),
    })),
  ];

  return new Response(JSON.stringify(index), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}

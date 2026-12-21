import type { APIContext } from "astro";
import { getCollection } from "astro:content";
import { SITE } from "../consts";
import { postLang, postSlug, projectSummary, projectTitle } from "../i18n/content";
import { ui } from "../i18n/ui";
import { markdownToText } from "../utils/search";

/** Plain-text site index following the llms.txt convention. */
export async function GET(context: APIContext) {
  const site = context.site ?? SITE.url;
  const abs = (path: string) => new URL(path, site).href;
  const projects = (await getCollection("projects")).sort((a, b) => a.data.order - b.data.order);
  const posts = (await getCollection("blog", ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  const lines = [
    `# ${SITE.title}`,
    "",
    `> ${ui.en["site.description"]}`,
    "",
    "Bilingual static site: Chinese lives at `/`, English under `/en/`.",
    "",
    "## Projects",
    "",
    ...projects.map(
      (p) =>
        `- [${projectTitle(p, "en")}](${abs(`/projects/${p.id}/`)}): ${markdownToText(projectSummary(p, "en"))} (${p.data.lang})`
    ),
    "",
    "## Posts",
    "",
    ...posts.map((p) => {
      const href = postLang(p.id) === "en" ? `/en/blog/${postSlug(p.id)}/` : `/blog/${postSlug(p.id)}/`;
      return `- [${p.data.title}](${abs(href)}): ${markdownToText(p.data.description)}`;
    }),
    "",
    "## Optional",
    "",
    `- [About](${abs("/about/")}): background and contact`,
    `- [Projects](${abs("/projects/")}): all projects grouped by category`,
    `- [Blog](${abs("/blog/")}): all posts`,
    `- [RSS (Chinese)](${abs("/rss.xml")}) and [RSS (English)](${abs("/en/rss.xml")})`,
    `- [Atom (Chinese)](${abs("/atom.xml")}) and [Atom (English)](${abs("/en/atom.xml")})`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

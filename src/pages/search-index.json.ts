import { getCollection } from "astro:content";

export async function GET() {
  const projects = await getCollection("projects");
  const posts = await getCollection("blog", ({ data }) => !data.draft);

  const index = [
    ...projects.map((p) => ({
      type: "Project",
      title: p.data.title,
      desc: p.data.summary,
      href: `/projects/${p.id}/`,
      keywords: [p.data.category, p.data.lang, ...p.data.summary.split(/\s+/)].join(" "),
    })),
    ...posts.map((p) => ({
      type: "Post",
      title: p.data.title,
      desc: p.data.description,
      href: `/blog/${p.id}/`,
      keywords: [p.data.title, p.data.description, ...p.data.tags].join(" "),
    })),
  ];

  return new Response(JSON.stringify(index), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}

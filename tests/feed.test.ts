import { describe, expect, it } from "vitest";
import { atomFeed, escapeXml, type AtomFeed } from "../src/utils/feed";

const baseFeed: AtomFeed = {
  title: "Sunse666",
  subtitle: "Tools & notes",
  author: "Sunse666",
  lang: "zh-CN",
  site: "https://example.com/",
  feedUrl: "https://example.com/atom.xml",
  entries: [
    {
      title: "First <post>",
      link: "https://example.com/blog/first/",
      summary: "A & B",
      published: new Date("2026-12-01T00:00:00Z"),
      updated: new Date("2026-12-05T00:00:00Z"),
      tags: ["Astro", "site"],
    },
    {
      title: "Second",
      link: "https://example.com/blog/second/",
      summary: "Plain",
      published: new Date("2026-12-10T00:00:00Z"),
    },
  ],
};

describe("atom feed", () => {
  it("escapes XML entities", () => {
    expect(escapeXml(`<a href="x" title='y'>&</a>`)).toBe(
      "&lt;a href=&quot;x&quot; title=&apos;y&apos;&gt;&amp;&lt;/a&gt;"
    );
  });

  it("renders one entry per post with self link and author", () => {
    const xml = atomFeed(baseFeed);
    expect(xml).toContain('<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="zh-CN">');
    expect(xml.match(/<entry>/g)).toHaveLength(2);
    expect(xml).toContain('<link href="https://example.com/atom.xml" rel="self" type="application/atom+xml" />');
    expect(xml).toContain("<author><name>Sunse666</name></author>");
    expect(xml).toContain("<title>First &lt;post&gt;</title>");
    expect(xml).toContain("<summary>A &amp; B</summary>");
    expect(xml).toContain('<category term="Astro" />');
  });

  it("uses the newest updated timestamp for the feed", () => {
    const xml = atomFeed(baseFeed);
    expect(xml).toContain("<updated>2026-12-10T00:00:00.000Z</updated>");
    expect(xml).toContain("<published>2026-12-01T00:00:00.000Z</published>");
    expect(xml).toContain("<updated>2026-12-05T00:00:00.000Z</updated>");
  });

  it("omits categories when a post has no tags", () => {
    const xml = atomFeed({ ...baseFeed, entries: [baseFeed.entries[1]] });
    expect(xml).not.toContain("<category");
  });
});

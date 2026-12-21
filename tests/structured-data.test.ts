import { describe, expect, it } from "vitest";
import { articleLd, breadcrumbLd, jsonLdGraph, projectLd } from "../src/utils/structured-data";

describe("articleLd", () => {
  const base = {
    title: "Post",
    description: "Summary",
    url: "https://example.com/blog/post/",
    image: "https://example.com/og.jpg",
    published: new Date("2026-06-09T00:00:00.000Z"),
    lang: "zh" as const,
  };

  it("builds a BlogPosting with defaults from the publish date", () => {
    const ld = articleLd(base);
    expect(ld["@type"]).toBe("BlogPosting");
    expect(ld.datePublished).toBe("2026-06-09T00:00:00.000Z");
    expect(ld.dateModified).toBe("2026-06-09T00:00:00.000Z");
    expect(ld.inLanguage).toBe("zh-CN");
    expect(ld.mainEntityOfPage).toEqual({ "@type": "WebPage", "@id": base.url });
    expect(ld.keywords).toBeUndefined();
  });

  it("prefers the updated date, tags and locale", () => {
    const ld = articleLd({
      ...base,
      updated: new Date("2026-07-01T00:00:00.000Z"),
      tags: ["astro", "blog"],
      lang: "en",
    });
    expect(ld.dateModified).toBe("2026-07-01T00:00:00.000Z");
    expect(ld.keywords).toBe("astro, blog");
    expect(ld.inLanguage).toBe("en");
  });
});

describe("projectLd", () => {
  it("maps repository, language and image and drops missing fields", () => {
    const ld = projectLd({
      name: "Quera",
      description: "Tool",
      url: "https://example.com/projects/quera/",
      updated: new Date("2026-05-01T00:00:00.000Z"),
      lang: "en",
      repo: "https://github.com/Sunse666/quera",
      language: "Go",
      image: "https://example.com/covers/quera.webp",
    });
    expect(ld["@type"]).toBe("SoftwareSourceCode");
    expect(ld.codeRepository).toBe("https://github.com/Sunse666/quera");
    expect(ld.programmingLanguage).toBe("Go");
    expect(JSON.parse(JSON.stringify(ld)).image).toBe("https://example.com/covers/quera.webp");

    const minimal = projectLd({
      name: "Quera",
      description: "Tool",
      url: "https://example.com/projects/quera/",
      updated: new Date("2026-05-01T00:00:00.000Z"),
      lang: "zh",
    });
    const parsed = JSON.parse(JSON.stringify(minimal));
    expect("codeRepository" in parsed).toBe(false);
    expect("image" in parsed).toBe(false);
  });
});

describe("breadcrumbLd and graph", () => {
  it("numbers breadcrumb items from one", () => {
    const ld = breadcrumbLd([
      { name: "Home", url: "https://example.com/" },
      { name: "Blog", url: "https://example.com/blog/" },
    ]);
    expect(ld.itemListElement.map((i) => i.position)).toEqual([1, 2]);
    expect(ld.itemListElement[1].name).toBe("Blog");
  });

  it("wraps nodes into a schema.org graph", () => {
    const graph = jsonLdGraph(breadcrumbLd([]), articleLd({
      title: "Post",
      description: "Summary",
      url: "https://example.com/blog/post/",
      image: "https://example.com/og.jpg",
      published: new Date("2026-06-09T00:00:00.000Z"),
      lang: "en",
    }));
    expect(graph["@context"]).toBe("https://schema.org");
    expect(graph["@graph"]).toHaveLength(2);
  });
});

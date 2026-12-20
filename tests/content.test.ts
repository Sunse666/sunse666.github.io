import { describe, expect, it, vi } from "vitest";

vi.mock("astro:content", () => ({ getCollection: vi.fn() }));

const { postLang, postSlug, projectTitle, projectSummary } = await import("../src/i18n/content");

const project = (data: Record<string, unknown>) => ({ data }) as never;

describe("locale routing helpers", () => {
  it("detects the locale from the first id segment", () => {
    expect(postLang("hello")).toBe("zh");
    expect(postLang("en/hello")).toBe("en");
    expect(postLang("guide/intro")).toBe("zh");
  });

  it("strips only the leading en segment from slugs", () => {
    expect(postSlug("en/hello")).toBe("hello");
    expect(postSlug("en/guide/intro")).toBe("guide/intro");
    expect(postSlug("guide/intro")).toBe("guide/intro");
  });
});

describe("project localization helpers", () => {
  const sample = project({ title: "标题", titleEn: "Title", summary: "摘要", summaryEn: "Summary" });
  const untranslated = project({ title: "标题", summary: "摘要" });

  it("keeps the original fields for Chinese", () => {
    expect(projectTitle(sample, "zh")).toBe("标题");
    expect(projectSummary(sample, "zh")).toBe("摘要");
  });

  it("uses English fields when present", () => {
    expect(projectTitle(sample, "en")).toBe("Title");
    expect(projectSummary(sample, "en")).toBe("Summary");
  });

  it("falls back to the original fields when English is missing", () => {
    expect(projectTitle(untranslated, "en")).toBe("标题");
    expect(projectSummary(untranslated, "en")).toBe("摘要");
  });
});

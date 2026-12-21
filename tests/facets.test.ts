import { describe, expect, it, vi } from "vitest";

vi.mock("astro:content", () => ({ getCollection: vi.fn() }));

const { categoryLabel, anchorId, facetSlug, tagHref, categoryHref } = await import("../src/utils/facets");

describe("facets helpers", () => {
  it("keeps the raw category name for Chinese", () => {
    expect(categoryLabel("Windows 桌面", "zh")).toBe("Windows 桌面");
  });

  it("maps known categories to English labels", () => {
    expect(categoryLabel("Windows 桌面", "en")).toBe("Windows Desktop");
    expect(categoryLabel("开发工具", "en")).toBe("Dev Tooling");
  });

  it("falls back to the raw name for unknown categories", () => {
    expect(categoryLabel("Other", "en")).toBe("Other");
  });

  it("builds a stable hex anchor id", () => {
    const hex = Buffer.from("Windows 桌面", "utf8").toString("hex");
    expect(anchorId("Windows 桌面")).toBe(`cat-${hex}`);
    expect(anchorId("Windows 桌面")).toBe(anchorId("Windows 桌面"));
  });

  it("slugifies labels while keeping CJK letters", () => {
    expect(facetSlug("Astro")).toBe("astro");
    expect(facetSlug("Windows 桌面")).toBe("windows-桌面");
    expect(facetSlug("  C# / .NET 8  ")).toBe("c-net-8");
    expect(facetSlug("///")).toBe("item");
  });

  it("builds localized archive hrefs", () => {
    expect(tagHref("建站", "zh")).toBe("/tags/建站/");
    expect(tagHref("Astro", "en")).toBe("/en/tags/astro/");
    expect(categoryHref("Windows 桌面", "zh")).toBe("/categories/windows-桌面/");
    expect(categoryHref("Windows 桌面", "en")).toBe("/en/categories/windows-桌面/");
  });
});

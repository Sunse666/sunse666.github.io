import { describe, expect, it, vi } from "vitest";

vi.mock("astro:content", () => ({ getCollection: vi.fn() }));

const { categoryLabel, anchorId } = await import("../src/utils/facets");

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
});

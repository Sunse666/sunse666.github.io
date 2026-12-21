import { describe, expect, it } from "vitest";
import { imagePlaceholder } from "../src/utils/lqip";
import rehypeImages from "../src/plugins/rehype-images.mjs";

describe("imagePlaceholder", () => {
  it("returns a webp data uri for a local cover", async () => {
    const uri = await imagePlaceholder("/covers/quera.webp");
    expect(uri).toMatch(/^data:image\/webp;base64,/);
    expect((uri ?? "").length).toBeLessThan(2000);
  });

  it("skips remote and missing images", async () => {
    expect(await imagePlaceholder("https://example.com/a.png")).toBeUndefined();
    expect(await imagePlaceholder("/covers/missing.webp")).toBeUndefined();
    expect(await imagePlaceholder()).toBeUndefined();
  });
});

describe("rehypeImages", () => {
  it("adds lazy loading and async decoding unless already set", () => {
    const tree = {
      type: "root",
      children: [
        { type: "element", tagName: "p", properties: {}, children: [{ type: "element", tagName: "img", properties: { src: "a.png" }, children: [] }] },
        { type: "element", tagName: "img", properties: { src: "b.png", loading: "eager" }, children: [] },
      ],
    };
    rehypeImages()(tree);
    const first = tree.children[0].children[0].properties as Record<string, string>;
    const second = tree.children[1].properties as Record<string, string>;
    expect(first.loading).toBe("lazy");
    expect(first.decoding).toBe("async");
    expect(second.loading).toBe("eager");
    expect(second.decoding).toBe("async");
  });
});

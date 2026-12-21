import { describe, expect, it } from "vitest";
import { remarkMermaid } from "../src/plugins/remark-mermaid.mjs";
import { rehypeMermaid } from "../src/plugins/rehype-mermaid.mjs";

describe("remarkMermaid", () => {
  it("turns mermaid fences into placeholder divs", () => {
    const tree = {
      type: "root",
      children: [{ type: "code", lang: "mermaid", value: "flowchart LR\n  A --> B" }],
    } as any;
    remarkMermaid()(tree);
    const node = tree.children[0];
    expect(node.type).toBe("mermaid");
    expect(node.value).toBeUndefined();
    expect(node.data.hName).toBe("div");
    expect(node.data.hProperties.className).toEqual(["mermaid-container"]);
    expect(node.data.hProperties.dataMermaidCode).toBe("flowchart LR\n  A --> B");
  });

  it("leaves other code fences untouched", () => {
    const tree = {
      type: "root",
      children: [{ type: "code", lang: "js", value: "const a = 1;" }],
    } as any;
    remarkMermaid()(tree);
    expect(tree.children[0].type).toBe("code");
    expect(tree.children[0].value).toBe("const a = 1;");
  });
});

function placeholder(code: string) {
  return {
    type: "root",
    children: [
      {
        type: "element",
        tagName: "div",
        properties: { className: ["mermaid-container"], dataMermaidCode: code },
        children: [],
      },
    ],
  } as any;
}

describe("rehypeMermaid", () => {
  it("replaces placeholders with paired light and dark SVGs", () => {
    const tree = placeholder("flowchart LR\n  A --> B");
    rehypeMermaid()(tree);
    const node = tree.children[0];
    expect(node.properties.className).toEqual(["mermaid-diagram"]);
    expect(node.children).toHaveLength(2);
    const [light, dark] = node.children;
    expect(light.properties.className).toEqual(["mermaid-svg", "mermaid-svg-light"]);
    expect(dark.properties.className).toEqual(["mermaid-svg", "mermaid-svg-dark"]);
    expect(light.children[0].tagName).toBe("svg");
    expect(light.children[0].properties.id).toBe("mermaid-0-light");
    expect(dark.children[0].properties.id).toBe("mermaid-0-dark");
  });

  it("falls back to an error block for invalid syntax", () => {
    const tree = placeholder("not a valid diagram %%%");
    rehypeMermaid()(tree);
    const node = tree.children[0];
    expect(node.properties.className).toContain("mermaid-diagram-error");
    expect(node.children[0].properties.className).toEqual(["mermaid-error"]);
    expect(node.children[0].children[1].tagName).toBe("pre");
  });
});

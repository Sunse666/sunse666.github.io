import { describe, expect, it } from "vitest";
import rehypeCodeGroup from "../src/plugins/rehype-code-group.mjs";

const p = (text: string) => ({
  type: "element",
  tagName: "p",
  properties: {},
  children: [{ type: "text", value: text }],
});
const ws = { type: "text", value: "\n" };
const pre = (lang: string) => ({
  type: "element",
  tagName: "pre",
  properties: { className: ["astro-code"], dataLanguage: lang },
  children: [{ type: "text", value: lang }],
});

function run(children: unknown[]) {
  const tree = { type: "root", children } as any;
  rehypeCodeGroup()(tree);
  return tree;
}

describe("rehypeCodeGroup", () => {
  it("wraps code blocks between markers into tabs and panels", () => {
    const tree = run([
      p("::: code-group labels=[npm, pnpm]"),
      ws,
      pre("bash"),
      ws,
      pre("bash"),
      ws,
      p(":::"),
    ]);
    expect(tree.children).toHaveLength(1);
    const group = tree.children[0];
    expect(group.properties.className).toEqual(["code-group"]);
    const [tablist, panelWrap] = group.children;
    expect(tablist.properties.role).toBe("tablist");
    expect(tablist.children.map((t: any) => t.children[0].value)).toEqual(["npm", "pnpm"]);
    expect(tablist.children[0].properties.ariaSelected).toBe("true");
    expect(tablist.children[1].properties.ariaSelected).toBe("false");
    expect(tablist.children[0].properties.ariaControls).toBe("code-group-0-panel-0");
    expect(panelWrap.children).toHaveLength(2);
    expect(panelWrap.children[0].properties.hidden).toBe(false);
    expect(panelWrap.children[1].properties.hidden).toBe(true);
    expect(panelWrap.children[0].children[0].tagName).toBe("pre");
  });

  it("keeps commas inside quoted labels", () => {
    const tree = run([
      p('::: code-group labels=["Shell, bash", \'zsh\']'),
      ws,
      pre("bash"),
      ws,
      pre("sh"),
      ws,
      p(":::"),
    ]);
    const tabs = tree.children[0].children[0].children;
    expect(tabs.map((t: any) => t.children[0].value)).toEqual(["Shell, bash", "zsh"]);
  });

  it("falls back to the fence language and a numbered label", () => {
    const tree = run([
      p("::: code-group"),
      ws,
      pre("js"),
      ws,
      pre(""),
      ws,
      p(":::"),
    ]);
    const tabs = tree.children[0].children[0].children;
    expect(tabs.map((t: any) => t.children[0].value)).toEqual(["js", "Code 2"]);
  });

  it("leaves malformed groups untouched", () => {
    const children = [
      p("::: code-group labels=[a]"),
      ws,
      pre("js"),
      ws,
      p("interrupting text"),
      ws,
      p(":::"),
    ];
    const tree = run([...children]);
    expect(tree.children.map((n: any) => n.tagName ?? n.type)).toEqual([
      "p",
      "text",
      "pre",
      "text",
      "p",
      "text",
      "p",
    ]);
  });
});

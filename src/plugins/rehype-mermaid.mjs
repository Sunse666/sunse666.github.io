import { createNodeEngine } from "@mermanjs/node";
import { assertSelfContainedSvgForDom } from "@mermanjs/web";
import { fromHtml } from "hast-util-from-html";
import { h } from "hastscript";
import { visit } from "unist-util-visit";

const engine = await createNodeEngine();

/** Render Mermaid source to a validated static SVG for one appearance. */
function renderSvg(code, preset, appearance, id) {
  const svg = engine.renderSvgSync(code, {
    optionsJson: JSON.stringify({
      version: 4,
      theme: { preset, appearance },
      svg: { diagram_id: id, pipeline: "parity" },
    }),
  });
  assertSelfContainedSvgForDom(svg);
  // Let the prose stylesheet scale the SVG to the column width.
  return svg.replace(/(<svg[^>]*style="[^"]*?)max-width:\s*[^;]+;?/, "$1");
}

/** Extract the raw diagram text kept on the placeholder node. */
function sourceOf(node) {
  const prop = node.properties?.dataMermaidCode ?? node.properties?.["data-mermaid-code"];
  if (typeof prop === "string" && prop) return prop.trim();
  return textOf(node).trim();
}

function textOf(node) {
  if (node.type === "text") return node.value ?? "";
  return (node.children ?? []).map(textOf).join("");
}

/** Replace mermaid placeholders with paired light and dark static SVGs. */
export function rehypeMermaid(options = {}) {
  const lightPreset = options.lightPreset ?? "studio";
  const darkPreset = options.darkPreset ?? "studio";

  return (tree) => {
    let index = 0;
    visit(tree, "element", (node) => {
      const classes = node.properties?.className;
      if (node.tagName !== "div" || !Array.isArray(classes) || !classes.includes("mermaid-container")) {
        return;
      }
      const code = sourceOf(node);
      const slot = index++;
      try {
        const lightSvg = renderSvg(code, lightPreset, "light", `mermaid-${slot}-light`);
        const darkSvg = renderSvg(code, darkPreset, "dark", `mermaid-${slot}-dark`);
        node.properties = { className: ["mermaid-diagram"] };
        node.children = [
          h("div", { class: "mermaid-svg mermaid-svg-light" }, fromHtml(lightSvg, { fragment: true }).children),
          h("div", { class: "mermaid-svg mermaid-svg-dark" }, fromHtml(darkSvg, { fragment: true }).children),
        ];
      } catch (error) {
        console.warn(
          `[rehype-mermaid] diagram ${slot} failed: ${error instanceof Error ? error.message : String(error)}`
        );
        node.properties = { className: ["mermaid-diagram", "mermaid-diagram-error"] };
        node.children = [
          h("div", { class: "mermaid-error" }, [
            h("p", {}, "Unable to render this Mermaid diagram. Check its syntax."),
            h("pre", { class: "mermaid-fallback-code" }, code),
          ]),
        ];
      }
    });
  };
}

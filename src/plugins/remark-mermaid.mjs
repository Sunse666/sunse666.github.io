import { visit } from "unist-util-visit";

/** Rewrite ```mermaid fences into placeholder divs for rehype-mermaid. */
export function remarkMermaid() {
  return (tree) => {
    visit(tree, "code", (node) => {
      if (node.lang !== "mermaid") return;
      const code = node.value;
      node.type = "mermaid";
      node.value = undefined;
      node.data = {
        hName: "div",
        hProperties: {
          className: ["mermaid-container"],
          dataMermaidCode: code,
        },
        hChildren: [{ type: "text", value: code }],
      };
    });
  };
}

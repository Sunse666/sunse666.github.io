// Wrap a paragraph holding one image with alt text into a figure with a caption.
function walk(node) {
  if (!Array.isArray(node.children)) return;
  for (let i = 0; i < node.children.length; i++) {
    const child = node.children[i];
    if (child.type === "element" && child.tagName === "p") {
      const meaningful = child.children.filter(
        (c) => !(c.type === "text" && !c.value.trim())
      );
      const img = meaningful.length === 1 && meaningful[0]?.tagName === "img" ? meaningful[0] : null;
      const alt = typeof img?.properties?.alt === "string" ? img.properties.alt.trim() : "";
      if (img && alt) {
        node.children[i] = {
          type: "element",
          tagName: "figure",
          properties: {},
          children: [
            img,
            {
              type: "element",
              tagName: "figcaption",
              properties: {},
              children: [{ type: "text", value: alt }],
            },
          ],
        };
        continue;
      }
    }
    walk(child);
  }
}

export default function rehypeFigure() {
  return (tree) => {
    walk(tree);
  };
}

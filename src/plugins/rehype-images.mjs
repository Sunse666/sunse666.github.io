// Add lazy loading and async decoding hints to prose images.
function walk(node) {
  if (!Array.isArray(node.children)) return;
  for (const child of node.children) {
    if (child.type === "element" && child.tagName === "img") {
      const props = (child.properties ??= {});
      if (props.loading === undefined) props.loading = "lazy";
      if (props.decoding === undefined) props.decoding = "async";
    }
    walk(child);
  }
}

export default function rehypeImages() {
  return (tree) => {
    walk(tree);
  };
}

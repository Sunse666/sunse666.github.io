// Mark external prose links to open in a new tab and show an indicator.
function mark(node, host) {
  if (!Array.isArray(node.children)) return;
  for (const child of node.children) {
    if (child.type === "element" && child.tagName === "a") {
      const href = child.properties?.href;
      if (typeof href === "string" && /^https?:\/\//i.test(href)) {
        let external = true;
        if (host) {
          try {
            external = new URL(href).host !== host;
          } catch {
            external = true;
          }
        }
        if (external) {
          const current = child.properties.className;
          const classes = Array.isArray(current)
            ? current
            : typeof current === "string"
              ? current.split(/\s+/).filter(Boolean)
              : [];
          child.properties.target = "_blank";
          child.properties.rel = "noopener noreferrer";
          child.properties.className = [...classes, "external-link"];
        }
      }
    }
    mark(child, host);
  }
}

export default function rehypeExternalLinks(options = {}) {
  let host = "";
  try {
    host = options.siteUrl ? new URL(options.siteUrl).host : "";
  } catch {
    host = "";
  }
  return (tree) => {
    mark(tree, host);
  };
}

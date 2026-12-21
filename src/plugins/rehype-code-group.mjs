// Turn ::: code-group marker paragraphs into tabbed panels around highlighted code blocks.

const START = /^:::\s*code-group(?:\s+(.*))?$/;
const END = /^:::\s*$/;
const QUOTES = /["'\u2018\u2019\u201c\u201d]/;

function textOf(node) {
  if (node.type === "text") return node.value ?? "";
  if (!Array.isArray(node.children)) return "";
  return node.children.map(textOf).join("");
}

function isParagraph(node) {
  return node?.type === "element" && node.tagName === "p";
}

function parseLabels(attrs) {
  const match = /labels\s*=\s*\[([^\]]*)\]/.exec(attrs ?? "");
  if (!match) return [];
  const labels = [];
  let cur = "";
  let quoted = false;
  for (const ch of match[1]) {
    if (QUOTES.test(ch)) {
      quoted = !quoted;
      continue;
    }
    if (ch === "," && !quoted) {
      labels.push(cur.trim());
      cur = "";
      continue;
    }
    cur += ch;
  }
  labels.push(cur.trim());
  return labels;
}

function labelFor(pre, labels, index) {
  const label = labels[index];
  if (label) return label;
  const lang = pre.properties?.dataLanguage;
  return typeof lang === "string" && lang ? lang : `Code ${index + 1}`;
}

function createGroup(preList, labels, groupId) {
  const id = `code-group-${groupId}`;
  const tabs = [];
  const panels = [];
  preList.forEach((pre, index) => {
    tabs.push({
      type: "element",
      tagName: "button",
      properties: {
        type: "button",
        className: ["code-group-tab"],
        role: "tab",
        id: `${id}-tab-${index}`,
        ariaControls: `${id}-panel-${index}`,
        ariaSelected: index === 0 ? "true" : "false",
        tabIndex: index === 0 ? 0 : -1,
        dataCodeTab: String(index),
      },
      children: [{ type: "text", value: labelFor(pre, labels, index) }],
    });
    panels.push({
      type: "element",
      tagName: "div",
      properties: {
        className: ["code-group-panel"],
        role: "tabpanel",
        id: `${id}-panel-${index}`,
        ariaLabelledBy: `${id}-tab-${index}`,
        dataCodePanel: String(index),
        hidden: index !== 0,
      },
      children: [pre],
    });
  });
  return {
    type: "element",
    tagName: "div",
    properties: { className: ["code-group"], dataCodeGroup: id },
    children: [
      {
        type: "element",
        tagName: "div",
        properties: {
          className: ["code-group-tabs"],
          role: "tablist",
          ariaLabel: "Code examples",
        },
        children: tabs,
      },
      {
        type: "element",
        tagName: "div",
        properties: { className: ["code-group-panels"] },
        children: panels,
      },
    ],
  };
}

function collectGroup(children, start, labels, nextId) {
  const preList = [];
  for (let j = start + 1; j < children.length; j++) {
    const node = children[j];
    if (isParagraph(node) && END.test(textOf(node).trim())) {
      if (preList.length === 0) return null;
      return { node: createGroup(preList, labels, nextId()), end: j };
    }
    if (node.type === "text" && !node.value.trim()) continue;
    if (node.type === "element" && node.tagName === "pre") {
      preList.push(node);
      continue;
    }
    return null;
  }
  return null;
}

function transformChildren(parent, nextId) {
  if (!Array.isArray(parent.children)) return;
  const out = [];
  for (let i = 0; i < parent.children.length; i++) {
    const child = parent.children[i];
    if (isParagraph(child)) {
      const match = START.exec(textOf(child).trim());
      if (match) {
        const group = collectGroup(parent.children, i, parseLabels(match[1]), nextId);
        if (group) {
          out.push(group.node);
          i = group.end;
          continue;
        }
      }
    }
    if (child?.type === "element") transformChildren(child, nextId);
    out.push(child);
  }
  parent.children = out;
}

export default function rehypeCodeGroup() {
  return (tree) => {
    let count = 0;
    transformChildren(tree, () => count++);
  };
}

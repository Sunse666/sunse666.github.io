import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, extname, relative } from "node:path";

const ROOTS = ["src", "tests", "astro.config.mjs", "vitest.config.ts"];
const EXTS = new Set([".ts", ".astro", ".css", ".mjs", ".js"]);
const CJK = /[\u3400-\u9fff\u3040-\u30ff]/;

function walk(path, out = []) {
  if (!statSync(path).isDirectory()) {
    if (EXTS.has(extname(path))) out.push(path);
    return out;
  }
  for (const name of readdirSync(path)) walk(join(path, name), out);
  return out;
}

// Track multi-line comment state so continuation lines count as comments.
function scan(file) {
  const errors = [];
  const lines = readFileSync(file, "utf8").split(/\r?\n/);
  let state = null;
  let streak = 0;
  let start = 0;

  const close = (n) => {
    if (streak > 2) errors.push(`${relative(process.cwd(), file)}:${start}-${start + streak - 1}: comment block has ${streak} lines (max 2)`);
    streak = 0;
  };

  lines.forEach((raw, i) => {
    const line = raw.trim();
    let commentText = "";
    let isCommentOnly = false;

    if (state) {
      isCommentOnly = true;
      commentText = line;
      const end = state === "html" ? "-->" : state === "jsx" ? "*/}" : "*/";
      if (line.includes(end)) state = null;
    } else if (/^\{\s*\/\*/.test(line)) {
      isCommentOnly = true;
      commentText = line;
      if (!line.includes("*/\}")) state = "jsx";
    } else if (line.startsWith("<!--")) {
      isCommentOnly = true;
      commentText = line;
      if (!line.includes("-->")) state = "html";
    } else if (line.startsWith("/*")) {
      isCommentOnly = true;
      commentText = line;
      if (!line.includes("*/")) state = "block";
    } else if (line.startsWith("//")) {
      isCommentOnly = true;
      commentText = line;
    }

    const inline = line.match(/(^|[^:])\/\/\s*(.+)$/);
    if (!isCommentOnly && inline && !/https?:\/\//.test(inline[0])) commentText = inline[2];

    if (commentText && CJK.test(commentText)) {
      errors.push(`${relative(process.cwd(), file)}:${i + 1}: comment must be in English`);
    }

    if (isCommentOnly && line !== "") {
      if (streak === 0) start = i + 1;
      streak += 1;
    } else {
      close();
    }
  });
  close();

  return errors;
}

const files = ROOTS.flatMap((root) => {
  try {
    return walk(root);
  } catch {
    return [];
  }
});

const errors = files.flatMap(scan);
if (errors.length > 0) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`Comment rules OK (${files.length} files checked).`);

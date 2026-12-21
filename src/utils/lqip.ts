import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const cache = new Map<string, Promise<string | undefined>>();

/** Build a tiny blurred webp data URI for a local public image as a loading placeholder. */
export function imagePlaceholder(src?: string): Promise<string | undefined> {
  if (!src || /^(?:https?:)?\/\//.test(src) || src.startsWith("data:")) return Promise.resolve(undefined);
  const cached = cache.get(src);
  if (cached) return cached;
  const pending = (async () => {
    try {
      const file = path.join(process.cwd(), "public", src.replace(/^\//, ""));
      if (!fs.existsSync(file)) return undefined;
      const buffer = await sharp(file).resize(24, 24, { fit: "inside" }).webp({ quality: 30 }).toBuffer();
      return `data:image/webp;base64,${buffer.toString("base64")}`;
    } catch {
      return undefined;
    }
  })();
  cache.set(src, pending);
  return pending;
}

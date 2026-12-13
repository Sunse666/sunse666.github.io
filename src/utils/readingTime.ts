/**
 * Rough reading time; CJK and latin text are counted separately.
 * Returns a localized "{n} min" style string.
 */
export function readingTime(body: string | undefined, lang: "zh" | "en" = "zh"): string {
  if (!body) return lang === "en" ? "1 min" : "1 分钟";
  const cjk = (body.match(/[\u3400-\u9FFF\u3040-\u30FF]/g) || []).length;
  const words = (body.match(/[A-Za-z0-9]+/g) || []).length;
  const minutes = Math.max(1, Math.round(cjk / 380 + words / 200));
  return lang === "en" ? `${minutes} min` : `${minutes} 分钟`;
}

export function formatDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}.${m}.${day}`;
}

/**
 * 粗略估算阅读时长。
 * 中文按 ~380 字/分钟，西文按 ~200 词/分钟，分别计数后合并。
 */
export function readingTime(body: string | undefined): string {
  if (!body) return "1 分钟";
  const cjk = (body.match(/[\u3400-\u9FFF\u3040-\u30FF]/g) || []).length;
  const words = (body.match(/[A-Za-z0-9]+/g) || []).length;
  const minutes = Math.max(1, Math.round(cjk / 380 + words / 200));
  return `${minutes} 分钟`;
}

export function formatDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}.${m}.${day}`;
}

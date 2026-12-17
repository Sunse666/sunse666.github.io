import type { Lang } from "../i18n/ui";
import { useTranslations } from "../i18n/utils";

/** Rough reading time; CJK and latin text are counted separately. */
export function readingTime(body: string | undefined, lang: Lang = "zh"): string {
  const t = useTranslations(lang);
  if (!body) return t("readingTime.empty");
  const cjk = (body.match(/[\u3400-\u9FFF\u3040-\u30FF]/g) || []).length;
  const words = (body.match(/[A-Za-z0-9]+/g) || []).length;
  const minutes = Math.max(1, Math.round(cjk / 380 + words / 200));
  return t("readingTime.value", { minutes });
}

/** Canonical date string used by cards, metadata, the archive and calendar marks. */
export function formatDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

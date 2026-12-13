import { defaultLang, languages, ui, type Lang } from "./ui";

/** Read the locale from the URL, falling back to the default. */
export function getLangFromUrl(url: URL): Lang {
  const [, first] = url.pathname.split("/");
  if (first && first in languages) return first as Lang;
  return defaultLang;
}

/** Build a translator for one locale. Placeholders look like {count}. */
export function useTranslations(lang: Lang) {
  return function t(key: string, vars?: Record<string, string | number>): string {
    const table = ui[lang] ?? ui[defaultLang];
    let text = (table as Record<string, string>)[key] ?? key;
    if (vars) {
      for (const [name, value] of Object.entries(vars)) {
        text = text.split(`{${name}}`).join(String(value));
      }
    }
    return text;
  };
}

/** Prefix an internal path with the locale segment; the default locale stays at the root. */
export function localePath(path: string, lang: Lang): string {
  if (lang === defaultLang) return path;
  return path === "/" ? `/${lang}/` : `/${lang}${path}`;
}

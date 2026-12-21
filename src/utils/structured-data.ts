import { SITE } from "../consts";
import type { Lang } from "../i18n/ui";

export interface BreadcrumbItem {
  name: string;
  url: string;
}

/** Build a BreadcrumbList node with 1-based positions in the given order. */
export function breadcrumbLd(items: BreadcrumbItem[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export interface ArticleLdInput {
  title: string;
  description: string;
  url: string;
  image: string;
  published: Date;
  updated?: Date;
  tags?: string[];
  lang: Lang;
}

/** Build a BlogPosting node from a post's frontmatter and public URL. */
export function articleLd(input: ArticleLdInput) {
  return {
    "@type": "BlogPosting",
    headline: input.title,
    description: input.description,
    url: input.url,
    mainEntityOfPage: { "@type": "WebPage", "@id": input.url },
    image: input.image,
    datePublished: input.published.toISOString(),
    dateModified: (input.updated ?? input.published).toISOString(),
    inLanguage: input.lang === "en" ? "en" : "zh-CN",
    author: { "@type": "Person", name: SITE.author },
    publisher: { "@type": "Person", name: SITE.author },
    keywords: input.tags?.length ? input.tags.join(", ") : undefined,
  };
}

export interface ProjectLdInput {
  name: string;
  description: string;
  url: string;
  updated: Date;
  lang: Lang;
  repo?: string;
  language?: string;
  image?: string;
}

/** Build a SoftwareSourceCode node for a project detail page. */
export function projectLd(input: ProjectLdInput) {
  return {
    "@type": "SoftwareSourceCode",
    name: input.name,
    description: input.description,
    url: input.url,
    codeRepository: input.repo,
    programmingLanguage: input.language,
    image: input.image,
    dateModified: input.updated.toISOString(),
    inLanguage: input.lang === "en" ? "en" : "zh-CN",
    author: { "@type": "Person", name: SITE.author },
    publisher: { "@type": "Person", name: SITE.author },
  };
}

/** Wrap schema nodes into a single @graph document. */
export function jsonLdGraph(...nodes: object[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}

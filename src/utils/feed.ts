export interface FeedEntry {
  title: string;
  link: string;
  summary: string;
  published: Date;
  updated?: Date;
  tags?: string[];
}

export interface AtomFeed {
  title: string;
  subtitle: string;
  author: string;
  lang: string;
  site: string;
  feedUrl: string;
  entries: FeedEntry[];
}

/** Escape the five XML entities for use in text nodes and attributes. */
export function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/** Latest timestamp across entries, used as the feed-level update stamp. */
function feedUpdated(entries: FeedEntry[]): Date {
  return entries.reduce((latest, entry) => {
    const date = entry.updated ?? entry.published;
    return date.valueOf() > latest.valueOf() ? date : latest;
  }, new Date(0));
}

/** Render an Atom 1.0 document from already localized entries. */
export function atomFeed(feed: AtomFeed): string {
  const entries = feed.entries
    .map((entry) => {
      const categories = (entry.tags ?? [])
        .map((tag) => `    <category term="${escapeXml(tag)}" />`)
        .join("\n");
      return [
        "  <entry>",
        `    <title>${escapeXml(entry.title)}</title>`,
        `    <link href="${escapeXml(entry.link)}" />`,
        `    <id>${escapeXml(entry.link)}</id>`,
        `    <published>${entry.published.toISOString()}</published>`,
        `    <updated>${(entry.updated ?? entry.published).toISOString()}</updated>`,
        `    <summary>${escapeXml(entry.summary)}</summary>`,
        ...(categories ? [categories] : []),
        "  </entry>",
      ].join("\n");
    })
    .join("\n");

  return [
    '<?xml version="1.0" encoding="utf-8"?>',
    `<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="${escapeXml(feed.lang)}">`,
    `  <title>${escapeXml(feed.title)}</title>`,
    `  <subtitle>${escapeXml(feed.subtitle)}</subtitle>`,
    `  <link href="${escapeXml(feed.site)}" />`,
    `  <link href="${escapeXml(feed.feedUrl)}" rel="self" type="application/atom+xml" />`,
    `  <id>${escapeXml(feed.feedUrl)}</id>`,
    `  <updated>${feedUpdated(feed.entries).toISOString()}</updated>`,
    `  <author><name>${escapeXml(feed.author)}</name></author>`,
    entries,
    "</feed>",
    "",
  ]
    .filter((line) => line !== "")
    .join("\n");
}

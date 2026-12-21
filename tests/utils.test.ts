import { describe, expect, it } from "vitest";
import { formatDate, isStale, readingTime } from "../src/utils/readingTime";
import { shuffled } from "../src/utils/shuffle";
import { markdownToText } from "../src/utils/search";
import { localePath, useTranslations } from "../src/i18n/utils";

describe("formatDate", () => {
  it("formats a UTC date without shifting the day", () => {
    expect(formatDate(new Date("2026-06-09"))).toBe("2026-06-09");
  });

  it("pads month and day", () => {
    expect(formatDate(new Date(Date.UTC(2026, 0, 5)))).toBe("2026-01-05");
  });
});

describe("isStale", () => {
  const now = new Date("2026-12-21T00:00:00.000Z");

  it("flags posts older than the threshold and keeps newer ones fresh", () => {
    expect(isStale(new Date("2026-01-01T00:00:00.000Z"), now)).toBe(true);
    expect(isStale(new Date("2026-12-01T00:00:00.000Z"), now)).toBe(false);
  });

  it("returns false when there is no date", () => {
    expect(isStale(undefined, now)).toBe(false);
  });
});

describe("readingTime", () => {
  it("never returns less than one minute", () => {
    expect(readingTime("", "zh")).toBe("1 分钟");
    expect(readingTime("", "en")).toBe("1 min");
  });

  it("uses the locale table", () => {
    expect(readingTime("正文".repeat(400), "zh")).toMatch(/分钟$/);
    expect(readingTime("word ".repeat(400), "en")).toMatch(/min$/);
  });
});

describe("localePath", () => {
  it("keeps the default locale at the root", () => {
    expect(localePath("/projects", "zh")).toBe("/projects");
    expect(localePath("/", "zh")).toBe("/");
  });

  it("prefixes other locales", () => {
    expect(localePath("/projects", "en")).toBe("/en/projects");
    expect(localePath("/", "en")).toBe("/en/");
  });
});

describe("useTranslations", () => {
  it("substitutes placeholders", () => {
    expect(useTranslations("en")("projects.subtitle", { count: 3, groups: 2 })).toContain("3");
  });

  it("falls back to the key name", () => {
    expect(useTranslations("zh")("nope.missing")).toBe("nope.missing");
  });
});

describe("shuffled", () => {
  it("returns a permutation without mutating the input", () => {
    const input = [1, 2, 3, 4, 5];
    const output = shuffled(input, () => 0);
    expect(output).toHaveLength(5);
    expect([...output].sort()).toEqual(input);
    expect(input).toEqual([1, 2, 3, 4, 5]);
  });

  it("produces a different order for a different RNG", () => {
    expect(shuffled(["a", "b", "c"], () => 0)).toEqual(["b", "c", "a"]);
    expect(shuffled(["a", "b", "c"], () => 0.99)).toEqual(["a", "b", "c"]);
  });
});

describe("markdownToText", () => {
  it("keeps prose and drops markdown markers", () => {
    const md = [
      "# Heading One",
      "",
      "Some **bold**, _italic_ and a [link](https://example.com) plus `inline`.",
      "",
      "![cover](https://example.com/a.png)",
      "",
      "> quoted line",
      "- list item",
      "",
      "```ts",
      "const a = 1;",
      "```",
    ].join("\n");
    expect(markdownToText(md)).toBe(
      "Heading One Some bold, italic and a link plus inline. quoted line list item const a = 1;"
    );
  });

  it("returns an empty string for empty input", () => {
    expect(markdownToText("   ")).toBe("");
  });
});

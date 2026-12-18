import { describe, expect, it } from "vitest";
import { formatDate, readingTime } from "../src/utils/readingTime";
import { localePath, useTranslations } from "../src/i18n/utils";

describe("formatDate", () => {
  it("formats a UTC date without shifting the day", () => {
    expect(formatDate(new Date("2026-06-09"))).toBe("2026-06-09");
  });

  it("pads month and day", () => {
    expect(formatDate(new Date(Date.UTC(2026, 0, 5)))).toBe("2026-01-05");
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

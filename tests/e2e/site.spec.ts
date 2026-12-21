import { test, expect } from "@playwright/test";

test.describe("home layout", () => {
  test("shows every project card with a unique shuffled cover", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/");

    const cards = page.locator(".post[data-shuffle]");
    await expect(cards).toHaveCount(10);

    const sources = () =>
      cards.evaluateAll((els) =>
        els.map((el) => el.querySelector<HTMLImageElement>(".cover-img")?.getAttribute("src") ?? "")
      );

    const first = await sources();
    expect(new Set(first).size).toBe(10);
    expect(first.every((src) => src.startsWith("/covers/"))).toBe(true);

    let changed = false;
    for (let i = 0; i < 5 && !changed; i++) {
      await page.reload();
      changed = (await sources()).join() !== first.join();
    }
    expect(changed).toBe(true);
  });

  test("timeline links to the archive", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/");

    const more = page.locator(".tl .more");
    await expect(more).toBeVisible();
    await expect(more).toHaveAttribute("href", /\/archive\/?$/);
    await expect(more).toContainText("更多动态");
  });
});

test.describe("responsive layout", () => {
  test("tablet keeps the right widgets and covers", async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 800 });
    await page.goto("/");

    const widgets = page.locator(".col-right.widgets");
    await expect(widgets).toBeVisible();
    await expect(widgets.locator(".tl")).toBeVisible();
    await expect(widgets.locator(".info")).toBeVisible();
    await expect(page.locator(".post .cover-img").first()).toBeVisible();
  });

  test("phone shows covers and right widgets without overflow", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    const cover = page.locator(".post .cover-img").first();
    await expect(cover).toBeVisible();
    const box = await cover.boundingBox();
    expect(box?.width ?? 0).toBeGreaterThan(40);

    const widgets = page.locator(".col-right.widgets");
    await expect(widgets).toBeVisible();
    await expect(widgets.locator(".tl")).toBeVisible();

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth
    );
    expect(overflow).toBeLessThanOrEqual(1);
  });
});

test.describe("interactions", () => {
  test("search finds body-only text", async ({ page }) => {
    await page.goto("/");
    await page.locator("#search-open").click();
    const input = page.locator("#search-input");
    await expect(input).toBeVisible();
    await input.fill("为什么是 Astro");

    const hits = page.locator("#search-results .hit");
    await expect(hits).toHaveCount(1);
    await expect(hits.first()).toContainText("重建这个站点");
  });

  test("slash opens search and recent queries are remembered and cleared", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("/");
    const input = page.locator("#search-input");
    await expect(input).toBeVisible();
    await expect(input).toBeFocused();

    await input.fill("为什么是 Astro");
    const hits = page.locator("#search-results .hit");
    await expect(hits).toHaveCount(1);

    // Keep the page in place so the test can reopen the dialog on the same document.
    await page.evaluate(() => {
      document.addEventListener("click", (e) => {
        if ((e.target as HTMLElement).closest(".hit")) e.preventDefault();
      });
    });
    await hits.first().click();
    expect(await page.evaluate(() => localStorage.getItem("search-recent"))).toContain("为什么是 Astro");

    await page.keyboard.press("Escape");
    await expect(page.locator("#search-modal")).toBeHidden();
    await page.keyboard.press("/");
    const recent = page.locator(".recent-item");
    await expect(recent).toHaveCount(1);
    await expect(recent.first()).toHaveText("为什么是 Astro");

    await recent.first().click();
    await expect(input).toHaveValue("为什么是 Astro");
    await expect(hits).toHaveCount(1);

    await input.fill("");
    await expect(recent).toHaveCount(1);
    await page.locator("[data-clear-recent]").click();
    await expect(page.locator(".recent-item")).toHaveCount(0);
    expect(await page.evaluate(() => localStorage.getItem("search-recent"))).toBeNull();
  });

  test("theme choice persists and reset restores light", async ({ page }) => {
    await page.goto("/");
    await page.locator("#theme-open").click();
    await page.locator('#theme-panel [data-mode="dark"]').click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

    await page.locator("#theme-open").click();
    await page.locator("#theme-reset").click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    const stored = await page.evaluate(() => localStorage.getItem("theme"));
    expect(stored).toBeNull();
  });

  test("reading font size persists and resets", async ({ page }) => {
    await page.goto("/blog/hello-world/");
    await page.locator("#theme-open").click();
    await page.locator("#font-inc").click();
    await expect(page.locator("#font-size-val")).toHaveText("17px");
    expect(await page.locator(".prose").evaluate((el) => getComputedStyle(el).fontSize)).toBe("17px");

    await page.reload();
    expect(await page.locator(".prose").evaluate((el) => getComputedStyle(el).fontSize)).toBe("17px");

    await page.locator("#theme-open").click();
    await page.locator("#theme-reset").click();
    expect(await page.locator(".prose").evaluate((el) => getComputedStyle(el).fontSize)).toBe("16px");
    expect(await page.evaluate(() => localStorage.getItem("reading-font-size"))).toBeNull();
  });

  test("immersive reading hides chrome and exits with Escape", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/blog/hello-world/");
    const toggle = page.locator("#reading-toggle");
    await expect(toggle).toBeVisible();

    await toggle.click();
    await expect(page.locator("html")).toHaveAttribute("data-reading", "on");
    await expect(page.locator(".nav-wrap")).toBeHidden();
    await expect(page.locator(".banner")).toBeHidden();
    await expect(page.locator(".col-left")).toBeHidden();
    await expect(toggle).toBeVisible();
    const width = await page.locator(".grid").evaluate((el) => el.getBoundingClientRect().width);
    expect(width).toBeLessThanOrEqual(54 * 16 + 2);

    await page.keyboard.press("Escape");
    await expect(page.locator("html")).toHaveAttribute("data-reading", "off");
    await expect(page.locator(".nav-wrap")).toBeVisible();
    await expect(page.locator(".banner")).toBeVisible();
    await expect(page.locator(".col-left")).toBeVisible();
  });

  test("floating controls stack without overlapping", async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 800 });
    await page.goto("/blog/hello-world/");
    const toc = page.locator("#floating-toc-btn");
    const toggle = page.locator("#reading-toggle");
    await expect(toc).toBeVisible();
    await expect(toggle).toBeVisible();
    const tocBox = await toc.boundingBox();
    const toggleBox = await toggle.boundingBox();
    expect(tocBox && toggleBox).toBeTruthy();
    expect(tocBox!.y + tocBox!.height).toBeLessThanOrEqual(toggleBox!.y);
    const centerToc = tocBox!.x + tocBox!.width / 2;
    const centerToggle = toggleBox!.x + toggleBox!.width / 2;
    expect(Math.abs(centerToc - centerToggle)).toBeLessThan(2);

    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    const top = page.locator("#to-top");
    await expect(top).toHaveClass(/show/);
    const topBox = await top.boundingBox();
    expect(topBox!.y).toBeGreaterThanOrEqual(toggleBox!.y + toggleBox!.height);
    await top.click();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(50);
  });

  test("reading progress bar tracks page scroll", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 700 });
    await page.goto("/blog/hello-world/");
    const bar = page.locator("#reading-progress span");
    await expect(bar).toHaveCount(1);
    expect(await bar.evaluate((el) => (el as HTMLElement).style.transform)).toBe("scaleX(0)");

    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForFunction(() => {
      const el = document.querySelector<HTMLElement>("#reading-progress span");
      return parseFloat(el?.style.transform.replace("scaleX(", "") ?? "0") >= 1;
    });
    await page.waitForTimeout(250);
    const ratio = await bar.evaluate((el) => el.getBoundingClientRect().width / window.innerWidth);
    expect(ratio).toBeGreaterThan(0.95);

    await page.goto("/projects/");
    await expect(page.locator("#reading-progress")).toHaveCount(0);
  });

  test("wallpaper mode switches to fullscreen and resets to banner", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/");
    await page.locator("#theme-open").click();
    await page.locator('#theme-panel [data-wallpaper="fullscreen"]').click();
    await expect(page.locator("html")).toHaveAttribute("data-wallpaper", "fullscreen");
    const banner = await page.locator(".banner").boundingBox();
    expect(banner?.y ?? -1).toBe(0);
    expect(banner?.height ?? 0).toBeGreaterThanOrEqual(880);

    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-wallpaper", "fullscreen");
    await page.locator("#theme-open").click();
    await page.locator("#theme-reset").click();
    await expect(page.locator("html")).toHaveAttribute("data-wallpaper", "banner");
    const stored = await page.evaluate(() => localStorage.getItem("wallpaper-mode"));
    expect(stored).toBeNull();
  });
});

test.describe("navbar on scroll", () => {
  test("hides on scroll down and returns on scroll up", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/projects/");
    const nav = page.locator(".nav-wrap");
    const box = await nav.boundingBox();
    expect(box?.y ?? 1).toBeGreaterThanOrEqual(0);

    const max = await page.evaluate(
      () => document.documentElement.scrollHeight - window.innerHeight
    );
    expect(max).toBeGreaterThan(600);
    await page.evaluate(() => window.scrollTo({ top: 600, behavior: "instant" }));
    await expect(nav).toHaveClass(/nav-hidden/);
    await expect.poll(async () => (await nav.boundingBox())?.y ?? 0).toBeLessThan(-10);

    await page.evaluate(() => window.scrollTo({ top: 300, behavior: "instant" }));
    await expect(nav).not.toHaveClass(/nav-hidden/);
    await expect.poll(async () => (await nav.boundingBox())?.y ?? -99).toBeGreaterThanOrEqual(0);
  });
});

test.describe("column proportions", () => {
  test("narrow sidebars keep the center column dominant on laptops", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/");

    const widths = () =>
      page.evaluate(() =>
        [".col-left", ".col-main", ".col-right"].map(
          (sel) => document.querySelector(sel)?.getBoundingClientRect().width ?? 0
        )
      );

    const [left, main, right] = await widths();
    expect(left).toBeGreaterThan(215);
    expect(left).toBeLessThan(240);
    expect(Math.abs(left - right)).toBeLessThan(2);
    expect(main).toBeGreaterThan(left * 2.7);

    await page.setViewportSize({ width: 1600, height: 900 });
    const [wideLeft, wideMain] = await widths();
    expect(wideLeft).toBeGreaterThan(275);
    expect(wideLeft).toBeLessThan(285);
    expect(wideMain).toBeGreaterThan(wideLeft * 2.9);
  });
});

test.describe("article lightbox", () => {
  test("opens images in a dialog with gallery navigation and Escape", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/blog/hello-world/");
    await page.evaluate(() => {
      const prose = document.querySelector(".prose");
      for (const [src, alt] of [
        ["/covers/quera.webp", "Quera cover"],
        ["/covers/dwalia.webp", "Dwalia cover"],
      ]) {
        const img = document.createElement("img");
        img.src = src;
        img.alt = alt;
        prose?.appendChild(img);
      }
    });

    const dialog = page.locator("#lightbox");
    await expect(dialog).not.toHaveAttribute("open", "");

    await page.locator(".prose img").first().click();
    await expect(dialog).toHaveAttribute("open", "");
    await expect(dialog.locator("[data-lb-img]")).toHaveAttribute("src", /quera\.webp$/);
    await expect(dialog.locator("[data-lb-caption]")).toHaveText("Quera cover");
    await expect(dialog.locator("[data-lb-count]")).toHaveText("1 / 2");

    await dialog.locator("[data-lb-next]").click();
    await expect(dialog.locator("[data-lb-img]")).toHaveAttribute("src", /dwalia\.webp$/);
    await expect(dialog.locator("[data-lb-count]")).toHaveText("2 / 2");

    await page.keyboard.press("ArrowLeft");
    await expect(dialog.locator("[data-lb-img]")).toHaveAttribute("src", /quera\.webp$/);

    await page.keyboard.press("Escape");
    await expect(dialog).not.toHaveAttribute("open", "");
  });
});

test.describe("facet archive pages", () => {
  test("tag links open dedicated tag archives per locale", async ({ page }) => {
    await page.goto("/blog/hello-world/");
    await page.locator("a.chip.tag", { hasText: "#建站" }).click();
    await expect(page).toHaveURL(/\/tags\/%E5%BB%BA%E7%AB%99\/$/);

    const cards = page.locator(".post");
    await expect(cards).toHaveCount(1);
    await expect(cards.first()).toContainText("重建这个站点");

    await page.goto("/tags/");
    await expect(page.locator(".facet .pill")).toHaveCount(2);
    await expect(page.locator('.facet .pill[href="/tags/astro/"]')).toBeVisible();

    await page.goto("/en/tags/site/");
    await expect(page.locator(".post")).toHaveCount(1);
    await expect(page.locator(".post").first()).toContainText("Rebuilding this site");
  });

  test("category links open dedicated project archives in both locales", async ({ page }) => {
    await page.goto("/");
    await page.locator('.cats a[href="/categories/windows-桌面/"]').click();
    await expect(page).toHaveURL(/\/categories\/windows-/);

    const cards = page.locator(".post");
    await expect(cards).toHaveCount(5);
    const sources = await cards.evaluateAll((els) =>
      els.map((el) => el.querySelector("img")?.getAttribute("src") ?? "")
    );
    expect(new Set(sources).size).toBe(5);

    await page.goto("/categories/");
    await expect(page.locator(".facet .pill")).toHaveCount(5);

    await page.goto("/en/categories/android/");
    await expect(page.locator(".post")).toHaveCount(2);
    await expect(page.locator(".banner")).toContainText("Android");
  });
});

test.describe("web app manifest", () => {
  test("pages link the manifest and all listed icons exist", async ({ page, request }) => {
    await page.goto("/");
    await expect(page.locator('link[rel="manifest"]')).toHaveAttribute("href", "/manifest.webmanifest");
    await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute(
      "href",
      "/icons/apple-touch-icon.png"
    );

    const res = await request.get("/manifest.webmanifest");
    expect(res.ok()).toBe(true);
    const manifest = await res.json();
    expect(manifest.start_url).toBe("/");
    expect(manifest.display).toBe("standalone");
    expect(manifest.icons.length).toBeGreaterThanOrEqual(3);
    for (const icon of manifest.icons) {
      const iconRes = await request.get(icon.src);
      expect(iconRes.ok()).toBe(true);
    }
  });
});

test.describe("feeds and llms.txt", () => {
  test("atom feeds are localized and linked from pages", async ({ page, request }) => {
    await page.goto("/");
    await expect(page.locator('link[type="application/atom+xml"]')).toHaveAttribute("href", "/atom.xml");

    const zh = await request.get("/atom.xml");
    expect(zh.ok()).toBe(true);
    expect(zh.headers()["content-type"]).toMatch(/xml/);
    const zhXml = await zh.text();
    expect(zhXml).toContain('<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="zh-CN">');
    expect(zhXml).toContain("重建这个站点");
    expect(zhXml).not.toContain("Rebuilding this site");

    const en = await request.get("/en/atom.xml");
    const enXml = await en.text();
    expect(enXml).toContain('xml:lang="en"');
    expect(enXml).toContain("Rebuilding this site");
    expect(enXml).toContain("https://sunse666.github.io/en/blog/hello-world/");
  });

  test("llms.txt lists projects, posts and feeds", async ({ request }) => {
    const res = await request.get("/llms.txt");
    expect(res.ok()).toBe(true);
    expect(res.headers()["content-type"]).toContain("text/plain");
    const text = await res.text();
    expect(text.startsWith("# Sunse666")).toBe(true);
    expect(text).toContain("## Projects");
    expect(text).toContain("[Quera](");
    expect(text).toContain("## Posts");
    expect(text).toContain("/blog/hello-world/");
    expect(text).toContain("/atom.xml");
  });
});


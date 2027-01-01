import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { projects } from "../../src/content/projects";

const siteUrl = "https://girirajpatel.dev";

const hasProjects = projects.length > 0;
const pages = [
  { path: "/", heading: "Hi, I’m Giriraj." },
  { path: "/about", heading: "About Me" },
  { path: "/experience", heading: "Experience & Education" },
  // Every page test covers the gallery as soon as a project is published.
  ...(hasProjects ? [{ path: "/projects", heading: "Projects" }] : []),
  { path: "/contact", heading: "Get in touch" },
];

for (const { path, heading } of pages) {
  test.describe(path, () => {
    test("renders without errors, overflow or placeholders", async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("console", (message) => {
        if (message.type() === "error") errors.push(message.text());
      });

      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading);
      await expect(page.locator("body")).not.toContainText(
        /Project Name|placeholder|your\.email|lorem ipsum|undefined|Invalid Date/i,
      );

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBe(0);

      // Links to a bare social homepage or "#" are placeholders.
      const hrefs = await page.locator("a").evaluateAll((links) => links.map((a) => a.getAttribute("href")));
      for (const href of hrefs) {
        expect(href).not.toMatch(/^#?$|^https:\/\/(www\.)?(instagram|github|linkedin)\.com\/?$/);
      }
      expect(errors).toEqual([]);
    });

    for (const colorScheme of ["light", "dark"] as const) {
      test(`is accessible and dark with a ${colorScheme} system preference`, async ({ page }) => {
        await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
        await page.goto(path);

        // Compare perceived lightness so the check does not depend on color syntax.
        const lightness = await page.evaluate(() => {
          const context = document.createElement("canvas").getContext("2d")!;
          context.fillStyle = getComputedStyle(document.body).backgroundColor;
          context.fillRect(0, 0, 1, 1);
          return Math.max(...context.getImageData(0, 0, 1, 1).data.slice(0, 3));
        });
        expect(lightness).toBeLessThan(50);

        const { violations } = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"])
          .analyze();
        expect(violations).toEqual([]);
      });
    }
  });
}

/** The links sit in the header on wide screens and behind a Menu button on phones. */
async function openMenu(page: Page) {
  const toggle = page.getByRole("button", { name: "Menu" });
  if (await toggle.isVisible()) await toggle.click();
  return page.getByRole("navigation", { name: "Main" });
}

test("home cards and menu links reach real pages", async ({ page }) => {
  for (const [name, path] of [
    [/About me/, "/about"],
    [/Experience/, "/experience"],
    [/Technical skills/, "/about#technical-skills"],
    [/Explore my work/, hasProjects ? "/projects" : "/experience"],
    [hasProjects ? /^Projects/ : /Get in touch/, hasProjects ? "/projects" : "/contact"],
  ] as const) {
    await page.goto("/");
    await page.locator("main").getByRole("link", { name }).click();
    await expect(page).toHaveURL(path);
  }

  await page.goto("/contact");
  const menu = await openMenu(page);
  await expect(menu.getByRole("link", { name: "Contact" })).toHaveAttribute("aria-current", "page");
  await menu.getByRole("link", { name: "Experience" }).click();
  await expect(page).toHaveURL("/experience");
  await expect(page.locator("header button")).toHaveAttribute("aria-expanded", "false");

  await page.goBack();
  await expect(page).toHaveURL("/contact");
  await page.getByRole("link", { name: /^GP/ }).click();
  await expect(page).toHaveURL("/");
});

test("contact stays one step away from the homepage", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("main").getByRole("link", { name: "Email" })).toHaveAttribute("href", /^mailto:/);
  await (await openMenu(page)).getByRole("link", { name: "Contact" }).click();
  await expect(page).toHaveURL("/contact");
});

test("contact page offers only the approved links", async ({ page }) => {
  await page.goto("/contact");
  const hrefs = await page.locator("main a").evaluateAll((links) => links.map((a) => a.getAttribute("href")));
  expect(hrefs).toEqual([
    "mailto:girirajpatel261@gmail.com",
    "https://www.linkedin.com/in/giriraj-patel-554a40302/",
    "https://github.com/Girirajp26",
  ]);
  await expect(page.locator("form")).toHaveCount(0);
});

test("the email address can be copied, with a fallback when copying is blocked", async ({ page, context, browserName }) => {
  // Only Chromium lets a test read the real clipboard.
  const realClipboard = browserName === "chromium";
  if (realClipboard) await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/contact");
  const button = page.getByRole("button", { name: "Copy email address" });
  await button.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("status")).toHaveText("Copied");
  if (realClipboard) {
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("girirajpatel261@gmail.com");
  }

  await page.evaluate(() => {
    navigator.clipboard.writeText = () => Promise.reject(new Error("blocked"));
  });
  await button.click();
  await expect(page.getByRole("status")).toContainText("Select the address");
});

test("about and experience pages link onward", async ({ page }) => {
  for (const [from, name, path] of [
    ["/about", "Experience", "/experience"],
    ["/about", "Get in touch", "/contact"],
    ["/experience", "Technical skills", "/about#technical-skills"],
    ["/experience", "Get in touch", "/contact"],
  ]) {
    await page.goto(from);
    await page.locator("main").getByRole("link", { name }).click();
    await expect(page).toHaveURL(path);
  }
});

test("skills are grouped by how they were gained", async ({ page }) => {
  await page.goto("/about#technical-skills");
  const section = page.getByRole("region", { name: "Technical skills" });
  await expect(section).toBeInViewport();
  for (const [index, [name, skills]] of (
    [
      ["Programming coursework", ["Java", "Python", "C", "SQL"]],
      ["Project experience", ["Python and pandas", "JavaScript", "React", "HTML and CSS", "GitHub and OpenAI APIs"]],
      ["Development familiarity", ["Next.js", "TypeScript", "Git", "Vercel", "GitHub Actions"]],
      ["AI-assisted development", ["Claude Code", "GitHub Copilot", "Prompt design", "AI tool evaluation"]],
    ] as const
  ).entries()) {
    await expect(section.getByRole("heading", { level: 3 }).nth(index)).toHaveText(name);
    await expect(section.getByRole("list").nth(index).getByRole("listitem")).toHaveText([...skills]);
  }
});

test("the site covers technical content only", async ({ page, request }) => {
  const nontechnical =
    /leadership|president|student organi[sz]ation|budget|attendee|community|wellness|fitness|hobb/i;
  for (const path of [...pages.map((entry) => entry.path), "/no-such-page"]) {
    await page.goto(path);
    // The whole document: text, labels, metadata, anchors and embedded page data.
    expect((await page.content()).match(nontechnical)?.[0], path).toBeUndefined();
  }
  expect(await (await request.get("/sitemap.xml")).text()).not.toMatch(nontechnical);
});

test("internal links and anchors resolve", async ({ page, request }) => {
  const hrefs = new Set<string>();
  for (const { path } of pages) {
    await page.goto(path);
    for (const href of await page.locator('a[href^="/"], a[href^="#"]').evaluateAll((links) =>
      links.map((link) => (link as HTMLAnchorElement).href),
    )) hrefs.add(href);
  }
  for (const href of hrefs) {
    const response = await request.get(href);
    expect(response.status(), href).toBe(200);
    const { hash } = new URL(href);
    if (hash) expect(await response.text(), href).toContain(`id="${hash.slice(1)}"`);
  }
});

test("roles show confirmed dates and status", async ({ page }) => {
  await page.goto("/experience");
  for (const [organization, period] of [
    ["UrbanCore", "Started June 2026 (past role)"],
    ["Legal Chain", "June 2025 – January 2026"],
  ]) {
    const heading = page.getByRole("heading", { name: organization, exact: true });
    await expect(page.getByRole("article").filter({ has: heading })).toContainText(period);
  }
  await expect(page.getByRole("article")).toHaveCount(2);
});

test("projects stay unpublished until confirmed", async ({ page }) => {
  test.skip(hasProjects, "Projects are published");
  for (const { path } of pages) {
    await page.goto(path);
    await expect(page.locator('a[href="/projects"]')).toHaveCount(0);
  }
  const response = await page.goto("/projects");
  expect(response?.status()).toBe(404);
  await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute("content", /noindex/);
});

test("the gallery shows every published project", async ({ page }) => {
  test.skip(!hasProjects, "No approved projects yet");
  await page.goto("/projects");
  await expect(page.getByRole("article")).toHaveCount(projects.length);
  for (const { name } of projects) {
    const heading = page.getByRole("heading", { name, exact: true });
    await expect(heading).toBeVisible();
    // The owner used AI assistance on every project so far, and each card says so.
    await expect(page.getByRole("article").filter({ has: heading })).toContainText("AI assistance");
  }
  // Every picture loads and is described.
  for (const image of await page.getByRole("article").getByRole("img").all()) {
    await image.scrollIntoViewIfNeeded();
    await expect(image).toHaveAttribute("alt", /\w+/);
    await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.naturalWidth)).toBeGreaterThan(0);
  }
});

test("navigation works by keyboard", async ({ page, browserName }) => {
  test.skip(browserName === "webkit", "WebKit does not tab to links unless the visitor turns that on");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: /^GP/ })).toBeFocused();
  await page.keyboard.press("Tab");

  const firstLink = page.getByRole("link", { name: "About", exact: true });
  const toggle = page.getByRole("button", { name: "Menu" });
  if (!(await toggle.isVisible())) {
    await expect(firstLink).toBeFocused();
    return;
  }

  // The closed menu is skipped, and Escape returns focus to the button.
  await expect(toggle).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Explore my work" })).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await page.keyboard.press("Enter");
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  await page.keyboard.press("Tab");
  await expect(firstLink).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");

  // Tabbing past the last link closes the menu, so it cannot cover the page.
  await page.keyboard.press("Enter");
  await page.getByRole("link", { name: "Contact", exact: true }).focus();
  await page.keyboard.press("Tab");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
});

for (const width of [320, 390, 600, 768, 1024, 1280, 1440, 1920]) {
  test(`pages fit a ${width}px screen, including with doubled text`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const { path } of pages) {
      await page.goto(path);
      // Doubling text at 320px is beyond the WCAG requirement, so start at 390px.
      for (const fontSize of width >= 390 ? ["100%", "200%"] : ["100%"]) {
        await page.evaluate((size) => (document.documentElement.style.fontSize = size), fontSize);
        const problems = await page.evaluate(() => {
          const root = document.documentElement;
          const clipped = [...document.querySelectorAll("main :is(h1, h2, h3, p, li, a, button, li > span)")]
            .filter((element) => !element.closest(".sr-only") && !element.closest("[aria-hidden]"))
            .filter((element) => {
              const tile = (element.closest("main .overflow-hidden") ?? root).getBoundingClientRect();
              // Measure the text itself: a long word can stick out of its element's box.
              const text = document.createRange();
              text.selectNodeContents(element);
              const box = text.getBoundingClientRect();
              return box.right > tile.right + 1 || box.bottom > tile.bottom + 1 || box.top < tile.top - 1;
            })
            .map((element) => element.textContent);
          return { overflow: root.scrollWidth - root.clientWidth, clipped };
        });
        expect(problems, `${path} at font size ${fontSize}`).toEqual({ overflow: 0, clipped: [] });
      }
    }
  });
}

test("reduced motion turns off transitions", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const { path } of pages) {
    await page.goto(path);
    const longest = await page.evaluate(() =>
      Math.max(...[...document.querySelectorAll("*")].map((e) => parseFloat(getComputedStyle(e).transitionDuration))),
    );
    expect(longest, path).toBeLessThan(0.001);
  }
});

test("the portrait is not shown anywhere", async ({ page }) => {
  for (const { path } of pages) {
    await page.goto(path);
    expect(await page.content()).not.toContain("portrait");
  }
});

test("skip link moves focus to the main content", async ({ page, browserName }) => {
  await page.goto("/experience");
  // WebKit does not tab to links unless the visitor turns that on.
  if (browserName === "webkit") await page.getByRole("link", { name: "Skip to content" }).focus();
  else await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
});

test("each page has a unique title, description and canonical URL", async ({ page }) => {
  const seen = { titles: new Set(), descriptions: new Set(), canonicals: new Set() };
  for (const { path } of pages) {
    await page.goto(path);
    seen.titles.add(await page.title());
    seen.descriptions.add(await page.locator('meta[name="description"]').getAttribute("content"));
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    expect(canonical).toBe(path === "/" ? siteUrl : siteUrl + path);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", canonical!);
    seen.canonicals.add(canonical);
  }
  expect(seen.titles.size).toBe(pages.length);
  expect(seen.descriptions.size).toBe(pages.length);
  expect(seen.canonicals.size).toBe(pages.length);
});

test("serves security headers, SEO files and a 404 page", async ({ request }) => {
  const home = await request.get("/");
  expect(home.headers()["x-content-type-options"]).toBe("nosniff");
  expect(home.headers()["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(home.headers()["x-powered-by"]).toBeUndefined();

  expect(await (await request.get("/robots.txt")).text()).toContain(`Sitemap: ${siteUrl}/sitemap.xml`);
  const locations = (await (await request.get("/sitemap.xml")).text()).match(/(?<=<loc>)[^<]+/g);
  expect(locations).toEqual(pages.map(({ path }) => siteUrl + path));
  expect((await request.get("/no-such-page")).status()).toBe(404);
  // The full-size original must not be served.
  expect((await request.get("/images/your-photo.jpg")).status()).toBe(404);
});

import { expect, test } from "@playwright/test";
import { resolve } from "node:path";

test("the story opens with Brawn and its chapters work by keyboard", async ({
  page,
}) => {
  const problems: string[] = [];
  page.on("pageerror", (error) => problems.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error" || message.type() === "warning")
      problems.push(message.text());
  });
  await page.goto("./");
  await expect(page).toHaveTitle("The Red Thread — Manchester · Maranello");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    /The Red\s*Thread/,
  );
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to the story" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  await page
    .getByRole("link", { name: "Begin the story", exact: true })
    .press("Enter");
  await expect(page).toHaveURL(/#archive$/);
  await expect(page.locator("#archive")).toBeFocused();
  await expect(page.locator("#ross-brawn")).toContainText("Michael Schumacher");
  await page
    .getByRole("link", { name: "Belonging", exact: true })
    .press("Enter");
  await expect(page.locator("#prologue")).toBeFocused();
  await page.locator("#open-1999").press("Enter");
  await expect(page).toHaveURL(/#shared-date$/);
  await expect(page.locator("#shared-date")).toBeFocused();
  await expect(
    page.getByRole("heading", { name: "One Sunday, two victories", level: 2 }),
  ).toBeVisible();
  const sameDay = page.locator("#shared-date");
  await expect(sameDay.locator("dl")).toContainText(/Manchester United\s*2/);
  await expect(sameDay.locator("dl")).toContainText(/Tottenham Hotspur\s*1/);
  await expect(sameDay.locator("ol li")).toHaveText([
    /Michael Schumacher\s*P1/,
    /Eddie Irvine\s*P2/,
  ]);
  await page
    .getByRole("link", { name: "See the 1999 championship records" })
    .press("Enter");
  await expect(page.locator("#evidence-1999")).toBeFocused();
  await page.getByRole("link", { name: "2002", exact: true }).press("Enter");
  await expect(page).toHaveURL(/#evidence-2002$/);
  await expect(page.locator("#evidence-2002")).toContainText("Arsenal");
  await expect(page.locator("#evidence-2002")).toContainText("Ferrari");
  await page.goBack();
  await expect(page).toHaveURL(/#evidence-1999$/);
  expect(problems).toEqual([]);
});

test("the reference appendix retains all ten audited title years", async ({
  page,
}) => {
  await page.goto("./#tapestry");
  const table = page.getByRole("table", {
    name: "1999–2008 championship comparison by year",
  });
  await expect(table).toBeVisible();
  await expect(table.locator("tbody tr")).toHaveCount(10);
  const rows = await table
    .locator("tbody tr")
    .evaluateAll((rows) =>
      rows.map((row) =>
        [...row.querySelectorAll("th, td")].map((cell) =>
          cell.textContent?.trim(),
        ),
      ),
    );
  expect(
    rows
      .filter((row) => row[1] === "Manchester United" && row[2] === "Ferrari")
      .map((row) => row[0]),
  ).toEqual(["1999", "2000", "2001", "2003", "2007", "2008"]);
});

test("the evidence-led graphics make their numerical claims available as text", async ({
  page,
}) => {
  await page.goto("./");
  const wait = page.locator(".wait-graphic");
  await expect(
    wait.getByRole("heading", { name: "Long enough to grow up" }),
  ).toBeVisible();
  await expect(wait.locator(".wait-number")).toHaveText([
    /26\s*years/,
    /21\s*years/,
    /16\s*years/,
    /13\s*years/,
    /19\s*years/,
    /18\s*years/,
  ]);
  await expect(wait.locator(".unfinished")).toHaveCount(3);
  const leaders = page.locator(".leadership-graphic");
  await expect(leaders.locator(".leader-row")).toHaveCount(4);
  await expect(leaders).toContainText("1986–2013");
  await expect(leaders).toContainText("1999");
  await expect(leaders).toContainText("First constructors' title");
  await expect(page.locator(".brazil-figure")).toContainText("98");
  await expect(page.locator(".brazil-figure")).toContainText("172");
});

test("touch, reduced motion and deep links work with JavaScript disabled", async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    baseURL,
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    javaScriptEnabled: false,
    reducedMotion: "reduce",
  });
  try {
    const page = await context.newPage();
    await page.goto("./#rebuilding");
    await page.locator("#open-1999").tap();
    await expect(page).toHaveURL(/#shared-date$/);
    await page
      .getByRole("link", { name: "See the 1999 championship records" })
      .tap();
    await expect(page).toHaveURL(/#evidence-1999$/);
    await expect(page.getByRole("table")).toBeVisible();
    await page.goBack();
    await expect(page).toHaveURL(/#shared-date$/);
    await page.goBack();
    await expect(page).toHaveURL(/#rebuilding$/);
  } finally {
    await context.close();
  }
});

test("responsive layouts load every local photo and fragment without page overflow", async ({
  page,
}) => {
  for (const width of [320, 390, 720, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("./");
    const photos = page.locator("main img");
    expect(await photos.count()).toBeGreaterThanOrEqual(18);
    for (const image of await photos.all()) {
      await image.scrollIntoViewIfNeeded();
      await expect
        .poll(() =>
          image.evaluate((element: HTMLImageElement) => element.naturalWidth),
        )
        .toBeGreaterThan(0);
    }
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    const missingAnchors = await page
      .locator('a[href^="#"]')
      .evaluateAll((links) =>
        links
          .map((link) => link.getAttribute("href"))
          .filter((href) => !document.getElementById(href?.slice(1) ?? "")),
      );
    expect(missingAnchors).toEqual([]);
  }
});

test("the editorial page, new figures and reference table pass axe", async ({
  page,
}) => {
  await page.goto("./#tapestry");
  await page.addScriptTag({
    path: resolve("node_modules/axe-core/axe.min.js"),
  });
  const violations = await page.evaluate(async () => {
    const axe = (window as Window & { axe?: typeof import("axe-core") }).axe;
    if (!axe) throw new Error("axe-core did not load in the preview page");
    const result = await axe.run();
    return result.violations.map(({ id, impact, nodes }) => ({
      id,
      impact,
      targets: nodes.map((node) => node.target),
    }));
  });
  expect(violations).toEqual([]);
});

test("the 1999 and 2003 archival links stay within one document", async ({
  page,
}) => {
  const documentRequests: string[] = [];
  page.on("request", (request) => {
    if (request.isNavigationRequest()) documentRequests.push(request.url());
  });
  await page.goto("./");
  await page
    .getByRole("link", { name: "1999", exact: true })
    .first()
    .press("Enter");
  await expect(page.locator("#shared-date")).toBeFocused();
  await page
    .getByRole("link", { name: "See the 1999 championship records" })
    .press("Enter");
  await expect(page.locator("#evidence-1999")).toBeFocused();
  await page.getByRole("link", { name: "2003", exact: true }).press("Enter");
  await page.getByRole("link", { name: "Ross Brawn’s account" }).press("Enter");
  await expect(page.locator("#ross-brawn")).toBeFocused();
  await expect(page.locator("#ross-brawn")).toContainText("Michael Schumacher");
  await page.goBack();
  await expect(page).toHaveURL(/#evidence-2003$/);
  expect(documentRequests).toHaveLength(1);
});

test("all five previous exhibit URLs lead to their inline destinations", async ({
  page,
}) => {
  for (const [slug, id] of Object.entries({
    "munich-clock": "munich-clock",
    "stretford-end": "stretford-end",
    monza: "monza",
    "before-barcelona": "shared-date",
    "ross-brawn": "ross-brawn",
  })) {
    await page.goto(`./archive/${slug}/`);
    await expect(page).toHaveURL(new RegExp(`#${id}$`));
    await expect(page.locator(`#${id}`)).toBeVisible();
  }
});
